import { useEffect, useRef, useState } from 'react';

const prettyName = (file) =>
  file.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^./, (c) => c.toUpperCase());

// Fallback if /models/index.json can't be read (e.g. a static host without it).
const FALLBACK = ['sample_assembly.obj'];

// Sample picker + import button, used in the Model section and the empty state.
// The sample list is every .obj/.stl found in public/models (see vite.config.js).
export default function ModelActions({ onLoadFile, onLoadSample, compact }) {
  const [samples, setSamples] = useState(FALLBACK);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    let alive = true;
    fetch('/models/index.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => { if (alive && Array.isArray(list) && list.length) setSamples(list); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const pick = (file) => { setOpen(false); onLoadSample(`/models/${file}`); };

  return (
    <div className={`model-actions${compact ? ' model-actions--compact' : ''}`}>
      <div className="samples" ref={boxRef}>
        <button className="btn btn--ghost samples__btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          Sample models <span aria-hidden="true">{open ? '▴' : '▾'}</span>
        </button>
        {open && (
          <ul className="samples__menu glass" role="menu">
            {samples.map((f) => (
              <li key={f}>
                <button role="menuitem" onClick={() => pick(f)}>
                  {prettyName(f)} <small>{f.split('.').pop().toUpperCase()}</small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <label className="btn btn--accent">
        Import model
        <input
          type="file"
          accept=".obj,.stl"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onLoadFile(file);
            e.target.value = '';
          }}
        />
      </label>
    </div>
  );
}
