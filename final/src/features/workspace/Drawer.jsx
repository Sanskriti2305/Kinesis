import { CloseIcon } from '../../components/Icons';

// A glass section that slides in next to the dock. It is ALWAYS mounted and
// only hidden with CSS — panels like Collaboration and the AI chat hold live
// state (the room connection, message history), so closing a section must
// never unmount it.
export default function Drawer({ id, active, title, sub, badge, onClose, children }) {
  const open = active === id;
  return (
    <section className={`drawer glass${open ? ' is-open' : ''}`} aria-hidden={!open} aria-label={title}>
      <header className="drawer__head">
        <div>
          <h3>{title}</h3>
          <p>{sub}</p>
        </div>
        <div className="drawer__head-right">
          {badge}
          <button className="drawer__close" onClick={onClose} aria-label={`Close ${title}`}><CloseIcon /></button>
        </div>
      </header>
      <div className="drawer__body">{children}</div>
    </section>
  );
}
