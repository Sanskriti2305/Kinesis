import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { startHandTracker, stopHandTracker, trackerRunning } from './scripts/tracker.js';

// Everything the browser talks to goes through the Vite server on ONE origin:
//   /api      -> AI service              (localhost:8787)
//   /collab   -> collaboration websocket (localhost:8790)
//   /gesture  -> gesture relay websocket (localhost:8765)
// That means a phone, a headset or a second laptop only needs the Vite URL —
// no per-device IP addresses — and it keeps working over https (wss).
const proxy = {
  '/api': { target: 'http://localhost:8787', changeOrigin: true },
  '/collab': { target: 'http://localhost:8790', ws: true, changeOrigin: true, rewrite: (p) => p.replace(/^\/collab/, '') },
  '/gesture': { target: 'http://localhost:8765', ws: true, changeOrigin: true, rewrite: (p) => p.replace(/^\/gesture/, '') },
};

const children = [];
function stopAll() {
  for (const child of children.splice(0)) { try { child.kill(); } catch { /* ignore */ } }
  stopHandTracker();
}

// Lists every .obj/.stl in public/models as /models/index.json so the sample
// picker shows new models automatically (drop a file in, it appears).
function listModels() {
  const dir = path.resolve('public/models');
  try {
    return fs.readdirSync(dir).filter((f) => /\.(obj|stl)$/i.test(f)).sort((a, b) => a.localeCompare(b));
  } catch { return []; }
}
function kinesisModelIndex() {
  return {
    name: 'kinesis-model-index',
    configureServer(server) {
      server.middlewares.use('/models/index.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(listModels()));
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'models/index.json', source: JSON.stringify(listModels()) });
    },
  };
}

function kinesisServices() {
  // Same helper services for the dev server AND the built-app preview server.
  const start = (server) => {
      stopAll(); // a config reload re-runs this; never leave duplicates behind
      const spawnService = (label, file, env = {}) => {
        const child = spawn(process.execPath, [file], { cwd: process.cwd(), env: { ...process.env, ...env }, stdio: 'inherit', windowsHide: true });
        child.on('error', (err) => console.error(`[kinesis] ${label} failed: ${err.message}`));
        children.push(child);
      };
      spawnService('AI service', 'ai/server.js', { AI_PORT: '8787' });
      spawnService('collaboration service', 'collaboration/server.js', { COLLAB_PORT: '8790' });
      spawnService('gesture bridge', 'bridge/server.js', { GESTURE_UDP_PORT: '5052', GESTURE_WS_PORT: '8765' });

      // Hand tracker: started automatically (see scripts/tracker.js).
      startHandTracker();

      // Lets the Devices panel (re)start the tracker if its camera window was closed.
      server.middlewares.use('/__kinesis/tracker', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        if (req.url.startsWith('/start') && req.method === 'POST') {
          const r = startHandTracker();
          res.end(JSON.stringify({ running: trackerRunning(), ...r }));
        } else {
          res.end(JSON.stringify({ running: trackerRunning() }));
        }
      });

      server.httpServer?.once('close', stopAll);
      process.once('exit', stopAll);
      process.once('SIGINT', () => { stopAll(); process.exit(130); });
      process.once('SIGTERM', () => { stopAll(); process.exit(143); });

      if (server.config.mode === 'xr') {
        server.httpServer?.once('listening', () => setTimeout(() => {
          console.log('\n[kinesis] XR mode: open the https:// "Network" address above on your phone / Quest / second laptop.\n[kinesis] Accept the one-time certificate warning (Advanced, then Proceed). AR and VR need https.\n');
        }, 300));
      }
  };
  return { name: 'kinesis-local-services', configureServer: start, configurePreviewServer: start };
}

// `npm run dev` serves https on every address at once, so the laptop
// (https://localhost:5173) and a phone / Quest (https://<your-LAN-IP>:5173)
// use the SAME running server. WebXR (AR/VR) needs https on the phone.
// Set KINESIS_HTTP=1 for plain http on localhost only. `dev:xr` is kept as an alias.
export default defineConfig(async ({ mode }) => {
  const plugins = [react(), kinesisServices(), kinesisModelIndex()];
  const xr = mode === 'xr' || !/^(1|true|yes)$/i.test(process.env.KINESIS_HTTP || '');
  if (xr) {
    const { default: basicSsl } = await import('@vitejs/plugin-basic-ssl');
    plugins.push(basicSsl());
  }
  return {
    plugins,
    server: { host: xr ? true : 'localhost', proxy },
    preview: { host: true, port: 5173, strictPort: false, proxy },
  };
});
