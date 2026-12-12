import { useState } from "react";
import "./Navbar.css";
import { IconMenu, IconClose, IconSearch, IconMic } from "../icons";
import UserMenu from "../UserMenu/UserMenu";

export default function Navbar({ sidebarOpen, onToggleSidebar }) {
  const [query, setQuery] = useState("");

  return (
    <header className={`apv-nav ${sidebarOpen ? "apv-nav--shifted" : ""}`}>
      <div className="apv-nav__inner">
        
        {/* LEFT — Menu + Logo */}
        <div className="apv-nav__left">
          <button
            className="apv-glass-pill apv-icon-btn"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            {sidebarOpen ? <IconClose /> : <IconMenu />}
          </button>

          <a href="/Home" className="apv-nav__logo">
            <span className="apv-logo-dot" />
            <span className="apv-logo-text">
              APNA<span className="apv-logo-red">-VIDEO</span>
            </span>
          </a>
        </div>

        {/* CENTER — Search */}
        <div className="apv-nav__center">
          <form className="apv-search apv-glass-pill" onSubmit={(e) => e.preventDefault()}>
            <IconSearch className="apv-search__icon" />
            <input
              className="apv-search__input"
              type="search"
              placeholder="Search videos, people, tags…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </div>

        {/* RIGHT — Actions */}
        <div className="apv-nav__right">
          <button className="apv-glass-pill apv-icon-btn apv-mobile-search-btn">
            <IconSearch />
          </button>

          <button className="apv-glass-pill apv-icon-btn apv-mic-btn">
            <IconMic />
          </button>

          <div className="apv-glass-pill apv-avatar-wrapper">
            <UserMenu />
          </div>
        </div>

      </div>
    </header>
  );
}