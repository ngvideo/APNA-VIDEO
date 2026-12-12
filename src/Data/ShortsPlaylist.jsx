// src/components/ShortsPlaylist.jsx
import React from "react";

export default function ShortsPlaylist({ shorts, activeIndex, onSelect }) {
  return (
    <div className="apv-short-playlist" role="tablist" aria-label="Shorts playlist">
      {shorts.map((short, index) => (
        <button
          key={short.id}
          type="button"
          role="tab"
          aria-selected={index === activeIndex}
          className={`apv-playlist-item ${
            index === activeIndex ? "active" : ""
          }`}
          onClick={() => onSelect(index)}
          title={short.title}
        >
          <img
            className="apv-playlist-thumb"
            src={short.thumbnail}
            alt={short.title}
            loading="lazy"
          />
          <span className="apv-playlist-overlay" aria-hidden="true" />
          <span className="apv-playlist-label">
            {short.title.split("|")[0].trim()}
          </span>
        </button>
      ))}
    </div>
  );
}