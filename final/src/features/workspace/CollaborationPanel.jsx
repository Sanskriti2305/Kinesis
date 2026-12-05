import { useEffect, useRef, useState } from 'react';
import { CollaborationBridge } from '../../collaboration/CollaborationBridge';

export default function CollaborationPanel({ manager, onStatus }) {
  const bridgeRef = useRef(null);
  const [room, setRoom] = useState('KINESIS-DEMO');
  const [status, setStatus] = useState('offline');
  const [connected, setConnected] = useState(false);
  const pendingStateRef = useRef(null);
  const gotStateRef = useRef(false);
  const applyingRemoteRef = useRef(false); // true while WE are loading a model someone else shared
  const publishTimerRef = useRef(null);
  const [peers, setPeers] = useState(null);

  useEffect(() => {
    const bridge = new CollaborationBridge({
      onStatusChange: (next) => { setStatus(next); setConnected(next === 'connected'); if (next !== 'connected') setPeers(null); onStatus?.(next); },
      onConnected: () => {
        // Don't blindly publish on join: a phone that joins with no model would
        // push an EMPTY scene over the room's real one. Wait for the room's
        // current state first; only publish ours if the room is empty. The
        // timer is a fallback for a server that sends no state to an empty room.
        gotStateRef.current = false;
        clearTimeout(publishTimerRef.current);
        publishTimerRef.current = setTimeout(() => { if (!gotStateRef.current) publishLocal(); }, 1200);
      },
      onPresence: (msg) => {
        const n = typeof msg.count === 'number' ? msg.count : Array.isArray(msg.clients) ? msg.clients.length : Array.isArray(msg.peers) ? msg.peers.length : null;
        if (n != null) setPeers(n);
      },
      onRemoteTransform: (msg) => manager?.applySharedTransform(msg.syncId || msg.uuid, msg.transform, msg.uuid),
      onRemoteSelection: (syncId) => manager?.selectBySyncId(syncId),
      onRoomState: (state) => {
        pendingStateRef.current = state || null;
        manager?.applySharedState(state);
        if (!gotStateRef.current) {
          gotStateRef.current = true;
          clearTimeout(publishTimerRef.current);
          if (!state?.model) publishLocal(); // room is empty: share what we have
        }
      },
      onRemoteModel: async (model) => {
        if (!manager || manager.modelRoot || !model) return;
        // Loading a shared model fires the normal "model changed" broadcast. Without
        // this flag we'd echo the model back — plus a fresh, untransformed snapshot
        // that overwrites everyone's current part positions for any later joiner.
        applyingRemoteRef.current = true;
        try {
          if (model.transfer?.base64) {
            const binary = atob(model.transfer.base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            const file = new File([bytes], model.transfer.name || 'shared-model.obj', { type: model.transfer.type || 'application/octet-stream' });
            await manager.loadModel(file);
          } else if (model.url) {
            await manager.loadModel(model.url);
          }
          if (pendingStateRef.current) manager.applySharedState(pendingStateRef.current);
        } catch { /* keep local session alive */ }
        finally { applyingRemoteRef.current = false; }
      },
    });
    const publishLocal = () => {
      if (!manager?.modelRoot) return; // nothing to share yet
      bridge.broadcastModel(manager.getModelSource?.());
      bridge.broadcastSnapshot(manager.getCollaborationSnapshot?.());
    };
    bridgeRef.current = bridge;
    return () => { clearTimeout(publishTimerRef.current); bridge.disconnect(); };
  }, [manager]);

  useEffect(() => {
    if (!manager) return undefined;
    const bridge = bridgeRef.current;
    const oldTransform = manager.onTransformChange;
    const oldSelection = manager.onSelectionSync;
    manager.onTransformChange = (uuid, transform, syncId) => {
      oldTransform?.(uuid, transform, syncId);
      bridge?.broadcastTransform(uuid, transform, syncId);
    };
    manager.onSelectionSync = (uuid, syncId) => {
      oldSelection?.(uuid, syncId);
      bridge?.broadcastSelection(uuid, syncId);
    };
    manager.onModelChange = (model) => {
      if (applyingRemoteRef.current) return; // came from the room; don't echo it back
      bridge?.broadcastModel(model);
      bridge?.broadcastSnapshot(manager.getCollaborationSnapshot?.());
    };
    return () => {
      manager.onTransformChange = oldTransform || null;
      manager.onSelectionSync = oldSelection || null;
      manager.onModelChange = null;
    };
  }, [manager]);

  const toggle = () => {
    if (connected) bridgeRef.current?.disconnect();
    else bridgeRef.current?.connect(room);
  };

  return (
    <aside className="collab-panel">
      <div className="collab-panel__header">
        <div><div className="collab-panel__title">Live Collaboration</div><div className="collab-panel__sub">Phase 6 · shared 3D session</div></div>
        <span className={`collab-status collab-status--${status}`}>{status}</span>
      </div>
      <div className="collab-panel__body">
        <label>Room code</label>
        <div className="collab-panel__row">
          <input value={room} onChange={(e) => setRoom(e.target.value.toUpperCase())} disabled={connected} />
          <button className="btn btn--accent" onClick={toggle}>{connected ? 'Leave' : 'Join'}</button>
        </div>
        <p>
          {connected && `Connected to room ${room}${peers != null ? ` · ${peers} in room` : ''}. Selection, transforms and model files are shared live.`}
          {!connected && status === 'connecting' && 'Connecting to the collaboration server…'}
          {!connected && status === 'failed' && 'Could not reach the collaboration server. Make sure npm run dev is running, then press Join again.'}
          {!connected && status !== 'connecting' && status !== 'failed' && 'Pick a room code and press Join. On another device, open this same page and use the same code.'}
        </p>
      </div>
    </aside>
  );
}
