// Floating glass dock: one button per feature section. Click to open that
// section's drawer, click again (or press Esc) to close it.
export default function Dock({ tabs, active, onSelect, badges = {} }) {
  return (
    <nav className="dock glass" aria-label="Workspace sections">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`dock__btn${active === t.id ? ' is-active' : ''}`}
          onClick={() => onSelect(t.id)}
          aria-pressed={active === t.id}
          title={t.title}
        >
          <t.icon />
          <span>{t.label}</span>
          {badges[t.id] && <i className="dock__dot" />}
        </button>
      ))}
    </nav>
  );
}
