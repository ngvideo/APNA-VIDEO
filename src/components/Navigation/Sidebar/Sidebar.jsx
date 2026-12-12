import "./Sidebar.css";
import {
  IconHome, IconTrending, IconSubs, IconLibrary,
  IconUpload, IconProfile, IconLogout, IconClose,
} from "../icons";

const PRIMARY = [
  { icon: <IconHome />, label: "Home", key: "home", active: true },
  { icon: <IconTrending />, label: "Trending", key: "trending" },
  { icon: <IconSubs />, label: "Subscriptions", key: "subs" },
  { icon: <IconLibrary />, label: "Library", key: "library" },
];
const SECONDARY = [
  { icon: <IconUpload />, label: "Upload", key: "upload" },
  { icon: <IconProfile />, label: "Profile", key: "profile" },
  { icon: <IconLogout />, label: "Logout", key: "logout", danger: true },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Backdrop (mobile) */}
      <div
        className={`apv-side-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`apv-side ${open ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        {/* Metal + glass layers */}
        <div className="apv-side__metal" aria-hidden="true" />
        <div className="apv-side__glass" aria-hidden="true" />

        <div className="apv-side__inner">
          {/* Brand row */}
          <div className="apv-side__brand">
            <span className="apv-side__brand-dot" />
            <span className="apv-side__brand-text">
              APNA<span className="apv-logo-red">-VIDEO</span>
            </span>
            <button
              className="apv-side__close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <IconClose />
            </button>
          </div>

          {/* Primary nav */}
          <nav className="apv-side__nav">
            {PRIMARY.map((it) => (
              <a
                key={it.key}
                href={`/${it.key}`}
                className={`apv-side__link ${it.active ? "is-active" : ""}`}
                onClick={onClose}
              >
                <span className="apv-side__link-icon">{it.icon}</span>
                <span className="apv-side__link-label">{it.label}</span>
                {it.active && <span className="apv-side__active-pill" />}
              </a>
            ))}
          </nav>

          <div className="apv-side__divider" />

          {/* Secondary nav */}
          <nav className="apv-side__nav">
            {SECONDARY.map((it) => (
              <a
                key={it.key}
                href={`/${it.key}`}
                className={`apv-side__link ${it.danger ? "is-danger" : ""}`}
                onClick={onClose}
              >
                <span className="apv-side__link-icon">{it.icon}</span>
                <span className="apv-side__link-label">{it.label}</span>
              </a>
            ))}
          </nav>

          <div className="apv-side__footer">
            <div className="apv-side__footer-avatar">A</div>
            <div className="apv-side__footer-meta">
              <div className="apv-side__footer-name">Apna User</div>
              <div className="apv-side__footer-hint">Free plan</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}