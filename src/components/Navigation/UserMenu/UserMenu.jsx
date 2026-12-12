
import { useState, useRef, useEffect } from "react";
import "./UserMenu.css";

import {
  IconUpload,
  IconPost,
  IconTodo,
  IconThought,
  IconProfile,
  IconLogout,
  IconBell,
} from "../icons";

// CREATE MENU
const MENU_ITEMS = [
  {
    icon: <IconUpload />,
    label: "Upload Video",
    hint: "Share a new clip",
    key: "upload",
  },
  {
    icon: <IconPost />,
    label: "Create Post",
    hint: "Write to your feed",
    key: "post",
  },
  {
    icon: <IconTodo />,
    label: "To-Do List",
    hint: "Plan your day",
    key: "todo",
  },
  {
    icon: <IconThought />,
    label: "Create Thought",
    hint: "Publish a quick thought",
    key: "thought",
  },
];

// ACCOUNT MENU
const ACCOUNT_ITEMS = [
  {
    icon: <IconProfile />,
    label: "My Profile",
    hint: "Manage your account",
    key: "profile",
  },
  {
    icon: <IconLogout />,
    label: "Logout",
    hint: "Sign out safely",
    key: "logout",
    danger: true,
  },
];

export default function UserMenu() {
  const [open, setOpen] = useState(false);

  const wrapRef = useRef(null);
  const closeTimer = useRef(null);

  // OPEN MENU ON HOVER
  const handleEnter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };

  // CLOSE MENU WITH SMALL DELAY
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  // CLICK OUTSIDE AND ESCAPE
  useEffect(() => {
    if (!open) return;

    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // CLEANUP TIMER
  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  return (
    <div
      className="apv-user"
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* AVATAR BUTTON */}

      <button
        type="button"
        className="apv-avatar-btn"
        aria-label="Open user menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="apv-avatar-ring" />

        <span className="apv-avatar">A</span>

        <span className="apv-avatar-badge">
          <IconBell />
        </span>
      </button>

      {/* DROPDOWN PANEL */}

      <div
        className={`apv-user-panel ${open ? "is-open" : ""}`}
        role="menu"
        aria-label="User menu"
      >
        {/* USER DETAILS */}

        <div className="apv-user-panel__head">
          <div className="apv-user-panel__avatar">A</div>

          <div className="apv-user-panel__user-info">
            <div className="apv-user-panel__name">
              Apna User
            </div>

            <div className="apv-user-panel__mail">
              user@apna-video.app
            </div>
          </div>
        </div>

        {/* CREATE SECTION */}

        <div className="apv-user-panel__section apv-create-section">

          <div className="apv-user-panel__label">
            <span className="apv-section-dot create-dot" />
            Create
          </div>

          {MENU_ITEMS.map((it) => (
            <button
              type="button"
              key={it.key}
              className="apv-user-panel__item apv-create-item"
              role="menuitem"
            >
              <span className="apv-user-panel__icon">
                {it.icon}
              </span>

              <span className="apv-user-panel__meta">
                <span className="apv-user-panel__item-label">
                  {it.label}
                </span>

                <span className="apv-user-panel__item-hint">
                  {it.hint}
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* DIVIDER */}

        <div className="apv-user-panel__divider" />

        {/* ACCOUNT SECTION */}

        <div className="apv-user-panel__section apv-account-section">

          <div className="apv-user-panel__label">
            <span className="apv-section-dot account-dot" />
            Account
          </div>

          {ACCOUNT_ITEMS.map((it) => (
            <button
              type="button"
              key={it.key}
              className={`apv-user-panel__item apv-account-item ${
                it.danger ? "is-danger" : ""
              }`}
              role="menuitem"
            >
              <span className="apv-user-panel__icon">
                {it.icon}
              </span>

              <span className="apv-user-panel__meta">
                <span className="apv-user-panel__item-label">
                  {it.label}
                </span>

                <span className="apv-user-panel__item-hint">
                  {it.hint}
                </span>
              </span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
