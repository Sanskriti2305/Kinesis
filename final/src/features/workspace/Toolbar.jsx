const GESTURE_STATUS_LABEL = {
  idle: 'Gesture: off',
  connecting: 'Gesture: connecting…',
  connected: 'Gesture: connected',
  disconnected: 'Gesture: relay offline',
};

// Slim top bar: way back home, the current model, and the live gesture
// status. Everything else lives in the feature sections (dock + drawers).
export default function Toolbar({ onHome, modelName, gestureStatus, activeGesture, gestureEnabled, onToggleGesture }) {
  return (
    <div className="toolbar">
      <button className="toolbar__brand toolbar__brand--link" onClick={onHome} title="Back to home">
        <span className="toolbar__back" aria-hidden="true">←</span>
        KINESIS <span>/ Spatial Workspace</span>
      </button>
      <div className="toolbar__actions">
        <span className="toolbar__model-name">{modelName || 'No model loaded'}</span>
        {gestureEnabled ? (
          <button className={`gesture-pill gesture-pill--${gestureStatus}`} onClick={onToggleGesture} title="Click to turn off gesture control">
            {GESTURE_STATUS_LABEL[gestureStatus] || gestureStatus}
            {gestureStatus === 'connected' && activeGesture && activeGesture !== 'NONE' && <em>{activeGesture}</em>}
          </button>
        ) : (
          <button className="btn btn--ghost" onClick={onToggleGesture}>Enable gestures</button>
        )}
      </div>
    </div>
  );
}
