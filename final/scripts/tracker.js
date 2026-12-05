// Starts the Python hand tracker (Hand_tracking/hand_tracker.py) for you.
//
//  - used automatically by `npm run dev` (see vite.config.js)
//  - or on its own:   npm run tracker          (just the tracker)
//                     npm run setup:python     (pip install -r requirements.txt)
//
// Set KINESIS_TRACKER=off to skip auto-start, KINESIS_PYTHON=<path> to force a Python.

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TAG = '[kinesis tracker]';

// requirements.txt package name -> the module name Python imports
const IMPORT_NAME = { 'opencv-python': 'cv2', 'opencv-contrib-python': 'cv2', 'opencv-python-headless': 'cv2', pillow: 'PIL', 'scikit-learn': 'sklearn', pyyaml: 'yaml' };

export function findPython() {
  const candidates = [];
  if (process.env.KINESIS_PYTHON) candidates.push([process.env.KINESIS_PYTHON, []]);
  if (process.platform === 'win32') candidates.push(['py', ['-3']], ['python', []], ['python3', []]);
  else candidates.push(['python3', []], ['python', []]);
  for (const [cmd, args] of candidates) {
    try {
      const r = spawnSync(cmd, [...args, '-c', 'import sys; print(sys.version_info[0])'], { encoding: 'utf8', windowsHide: true, timeout: 8000 });
      if (r.status === 0 && r.stdout.trim() === '3') return { cmd, args };
    } catch { /* try next */ }
  }
  return null;
}

function requiredModules(reqFile) {
  if (!fs.existsSync(reqFile)) return [];
  return fs.readFileSync(reqFile, 'utf8').split(/\r?\n/)
    .map((l) => l.replace(/#.*/, '').trim())
    .filter(Boolean)
    .map((l) => l.split(/[<>=!~;[ ]/)[0].toLowerCase())
    .map((n) => IMPORT_NAME[n] || n.replace(/-/g, '_'));
}

function missingModules(py, mods) {
  if (!mods.length) return [];
  const code = `import importlib.util,sys\nprint(','.join(m for m in sys.argv[1:] if importlib.util.find_spec(m) is None))`;
  const r = spawnSync(py.cmd, [...py.args, '-c', code, ...mods], { encoding: 'utf8', windowsHide: true, timeout: 15000 });
  return r.status === 0 ? r.stdout.trim().split(',').filter(Boolean) : [];
}

let child = null;

export function trackerRunning() {
  return !!child && child.exitCode === null && !child.killed;
}

export function startHandTracker({ cwd = process.cwd() } = {}) {
  if (trackerRunning()) return { ok: true, already: true };
  if (/^(off|0|false|no)$/i.test(process.env.KINESIS_TRACKER || '')) return { ok: false, reason: 'disabled (KINESIS_TRACKER=off)' };

  const dir = path.join(cwd, 'Hand_tracking');
  const script = path.join(dir, 'hand_tracker.py');
  if (!fs.existsSync(script)) { console.warn(`${TAG} ${script} not found, skipping.`); return { ok: false, reason: 'hand_tracker.py not found' }; }

  const py = findPython();
  if (!py) {
    console.warn(`${TAG} Python 3 was not found on this machine, so hand tracking was not started.\n${TAG} Install Python 3 (tick "Add to PATH"), or set KINESIS_PYTHON to its full path.`);
    return { ok: false, reason: 'python not found' };
  }
  const missing = missingModules(py, requiredModules(path.join(cwd, 'requirements.txt')));
  if (missing.length) {
    console.warn(`${TAG} Missing Python packages: ${missing.join(', ')}.\n${TAG} Run once:  npm run setup:python`);
    return { ok: false, reason: `missing python packages: ${missing.join(', ')}` };
  }

  const startedAt = Date.now();
  // Run it through a wrapper that suppresses the OpenCV preview window, so the
  // webcam is used silently in the background (set KINESIS_TRACKER_WINDOW=1 to see it).
  const wrapper = path.join(path.dirname(fileURLToPath(import.meta.url)), 'headless_tracker.py');
  child = spawn(py.cmd, [...py.args, '-u', wrapper, 'hand_tracker.py'], { cwd: dir, stdio: 'inherit', windowsHide: true });
  console.log(`${TAG} started in the background, no preview window (python ${py.cmd}${py.args.length ? ' ' + py.args.join(' ') : ''}). It stops when you stop npm.`);
  child.on('error', (err) => { console.error(`${TAG} failed to start: ${err.message}`); child = null; });
  child.on('exit', (code, signal) => {
    const quick = Date.now() - startedAt < 6000;
    if (signal || code === 0) console.log(`${TAG} stopped.`);
    else console.warn(`${TAG} exited with code ${code}${quick ? ' right after starting. Is the webcam in use by another app?' : '.'}`);
    child = null;
  });
  return { ok: true };
}

export function stopHandTracker() {
  if (child) { try { child.kill(); } catch { /* already gone */ } child = null; }
}

// ---- CLI:  node scripts/tracker.js [run|setup] ----
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv[2] || 'run';
  const py = findPython();
  if (!py) { console.error(`${TAG} Python 3 not found.`); process.exit(1); }
  if (mode === 'setup') {
    const r = spawnSync(py.cmd, [...py.args, '-m', 'pip', 'install', '-r', 'requirements.txt'], { stdio: 'inherit' });
    process.exit(r.status ?? 1);
  }
  const res = startHandTracker();
  if (!res.ok) process.exit(1);
  process.on('SIGINT', () => { stopHandTracker(); process.exit(0); });
}
