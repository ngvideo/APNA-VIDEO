// src/components/ShortsPlaylist.jsx
import React from "react";

export default function ShortsPlaylist({ shorts, activeIndex, onSelect }) {
  return (
    <div className="apv-short-playlist">
      {shorts.map((short, index) => (
        <button
          key={short.id}
          className={`apv-playlist-item ${
            index === activeIndex ? "active" : ""
          }`}
          onClick={() => onSelect(index)}
          aria-label={`Play ${short.title}`}
          title={short.title}
        >
          <span className="apv-playlist-emoji" aria-hidden="true">
            🎬
          </span>
          <span className="apv-playlist-label">
            {short.title.slice(0, 12)}…
          </span>
        </button>
      ))}
    </div>
  );
}