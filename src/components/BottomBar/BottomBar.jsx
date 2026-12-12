
import { NavLink, useNavigate } from "react-router-dom";
import "./BottomBar.css";

export default function BottomBar() {
  const navigate = useNavigate();

  return (
    <nav className="apv-bottom-bar">

      {/* HOME */}
      <NavLink
        to="/home"
        end
        className={({ isActive }) =>
          `apv-bottom-item ${isActive ? "active" : ""}`
        }
      >
        <svg viewBox="0 0 24 24">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9.5V21h13V9.5" />
          <path d="M9 21v-7h6v7" />
        </svg>
        <span>Home</span>
      </NavLink>

      {/* SHORTS */}
      <NavLink
        to="/shorts"
        className={({ isActive }) =>
          `apv-bottom-item ${isActive ? "active" : ""}`
        }
      >
        <svg viewBox="0 0 24 24">
          <rect x="4" y="3" width="16" height="18" rx="4" />
          <path d="M10 8l5 4-5 4V8z" />
        </svg>
        <span>Shorts</span>
      </NavLink>

      {/* UPLOAD */}
      <button
        type="button"
        className="apv-bottom-upload"
        onClick={() => navigate("/upload")}
        aria-label="Upload video"
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {/* TWEETS */}
      <NavLink
        to="/tweets"
        className={({ isActive }) =>
          `apv-bottom-item ${isActive ? "active" : ""}`
        }
      >
        <svg viewBox="0 0 24 24">
          <path d="M21 5.5a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 12 12 0 0 1-8.7-4.4 4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2 18.3a11.9 11.9 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 21 5.5z" />
        </svg>
        <span>Tweets</span>
      </NavLink>

      {/* NOTIFICATIONS */}
      <NavLink
        to="/notifications"
        className={({ isActive }) =>
          `apv-bottom-item ${isActive ? "active" : ""}`
        }
      >
        <svg viewBox="0 0 24 24">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>
        <span>Notifications</span>
      </NavLink>

    </nav>
  );
}
