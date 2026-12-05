import { useEffect, useState } from 'react';

const STATUS = {
  idle: 'Off',
  connecting: 'Connecting…',
  connected: 'Connected',
  disconnected: 'Relay offline',
};

// Can THIS device do WebXR? Needs https (or localhost) + a browser/device that supports it.
function useXrReadiness() {
  const [r, setR] = useState({ secure: window.isSecureContext, xr: !!navigator.xr, ar: null, vr: null });
  useEffect(() => {
    let alive = true;
    if (!navigator.xr) return undefined;
    Promise.all([
      navigator.xr.isSessionSupported('immersive-ar').catch(() => false),
      navigator.xr.isSessionSupported('immersive-vr').catch(() => false),
    ]).then(([ar, vr]) => { if (alive) setR((p) => ({ ...p, ar, vr })); });
    return () => { alive = false; };
  }, []);
  return r;
}

function xrNote(r, kind) {
  if (!r.secure) return { ok: false, text: 'Needs https. Run npm run dev and open the https:// address on this device.' };
  if (!r.xr) return { ok: false, text: 'WebXR is not available in this browser.' };
  if (r[kind] === false) return { ok: false, text: kind === 'ar' ? 'Not supported on this device. Use Chrome on an ARCore Android phone.' : 'Not supported on this device. Use the Quest browser.' };
  if (r[kind] === null) return { ok: true, text: 'Checking…' };
  return { ok: true, text: 'Ready' };
}

// "Why isn't AR working?" — one tap shows exactly what this phone supports.
function ArCheck() {
  const [rows, setRows] = useState(null);
  const run = async () => {
    const ua = navigator.userAgent;
    const chrome = /Chrome\/(\d+)/.exec(ua)?.[1];
    const android = /Android (\d+(\.\d+)?)/.exec(ua)?.[1];
    const out = [
      ['Address', location.origin],
      ['Secure (https)', window.isSecureContext ? 'yes' : 'NO: AR needs https'],
      ['Browser', /iPhone|iPad|iPod/.test(ua) ? 'iOS: WebXR AR not available' : chrome ? `Chrome ${chrome}${android ? ' / Android ' + android : ''}` : 'not Chrome: use Chrome on Android'],
      ['navigator.xr', navigator.xr ? 'present' : 'MISSING'],
    ];
    if (navigator.xr) {
      for (const k of ['immersive-ar', 'immersive-vr']) {
        let v; try { v = await navigator.xr.isSessionSupported(k); } catch (e) { v = 'error: ' + e.message; }
        out.push([k, v === true ? 'supported' : v === false ? 'NOT supported' : v]);
      }
    }
    setRows(out);
  };
  return (
    <>
      <button className="btn btn--ghost" onClick={run} style={{ marginTop: 6 }}>Check AR support</button>
      {rows && (
        <ul className="devices__hints">
          {rows.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
          {rows.some(([k, v]) => k === 'immersive-ar' && /NOT/.test(v)) && (
            <li><b>Fix</b><span>Install / update "Google Play Services for AR" from the Play Store, then restart Chrome.</span></li>
          )}
        </ul>
      )}
    </>
  );
}

// Input devices: webcam hand gestures, Quest 3S VR, phone AR.
export default function DevicesPanel({ gestureEnabled, gestureStatus, activeGesture, onToggleGesture, onEnterVR, onToggleAR, arActive, hasModel, trackerNote, arError }) {
  const xr = useXrReadiness();
  const vrNote = xrNote(xr, 'vr');
  const arNote = xrNote(xr, 'ar');
  return (
    <div className="devices">
      <div className="devices__card">
        <div className="devices__row">
          <div>
            <h4>Hand gestures</h4>
            <p>Webcam tracking via the Python hand tracker.</p>
          </div>
          <span className={`gesture-pill gesture-pill--${gestureEnabled ? gestureStatus : 'idle'}`}>
            {gestureEnabled ? (STATUS[gestureStatus] || gestureStatus) : 'Off'}
            {gestureEnabled && gestureStatus === 'connected' && activeGesture && activeGesture !== 'NONE' && <em>{activeGesture}</em>}
          </span>
        </div>
        <button className={`btn ${gestureEnabled ? 'btn--tool btn--tool-active' : 'btn--accent'}`} onClick={onToggleGesture}>
          {gestureEnabled ? 'Turn off gestures' : 'Enable gestures'}
        </button>
        <ul className="devices__hints">
          <li><b>Pinch + move</b><span>Move</span></li>
          <li><b>Four fingers open</b><span>Scale</span></li>
          <li><b>Thumb + index</b><span>Rotate</span></li>
        </ul>
        <small>The hand tracker starts with <code>npm run dev</code>. Select a part first, then pinch, spread or twist.</small>
        {trackerNote && <small className="devices__warn">{trackerNote}</small>}
      </div>

      <div className="devices__card">
        <h4>Quest 3S (VR)</h4>
        <p>Enter an immersive session with native hand tracking.</p>
        <button className="btn btn--ghost" onClick={onEnterVR} disabled={!vrNote.ok}>🥽 Enter VR</button>
        <small className={vrNote.ok ? 'devices__ok' : 'devices__warn'}>{vrNote.text}</small>
      </div>

      <div className="devices__card">
        <h4>Phone AR</h4>
        <p>Place the model on a real surface using your phone.</p>
        <button
          className="btn btn--ghost"
          onClick={onToggleAR}
          disabled={(!hasModel && !arActive) || !arNote.ok}
          title={!hasModel && !arActive ? 'Load a model first' : 'Start an AR session on this phone'}
        >
          {arActive ? '📱 Exit AR' : '📱 Start AR'}
        </button>
        <small className={arNote.ok ? 'devices__ok' : 'devices__warn'}>{arNote.text}</small>
        {arNote.ok && !hasModel && !arActive && <small>Load a model first (or join a collaboration room that has one).</small>}
        {arError && <small className="devices__warn">{arError}</small>}
        <ArCheck />
      </div>
    </div>
  );
}
