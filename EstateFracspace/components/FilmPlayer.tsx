"use client";

import { useState } from "react";

const FILM_SRC = "/assets/e0ca1260466c7a732b8576db974dc6ed.mp4";
const POSTER_SRC = "/assets/97bb687d510886b643364e7b36e1a62d.jpg";

export default function FilmPlayer() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src={FILM_SRC}
        poster={POSTER_SRC}
        controls
        autoPlay
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          background: "#000000",
        }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play the Fracspace Estate film"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        padding: 0,
        border: 0,
        cursor: "pointer",
        background: "#000000",
      }}
    >
      <img
        src={POSTER_SRC}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          background: "rgba(4,10,23,0.35)",
        }}
      />
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span
          className="v6-pulse"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 104,
            height: 104,
            borderRadius: "50%",
            background: "#FFFFFF",
            boxShadow: "0 0 0 12px rgba(255,255,255,0.18), 0 20px 50px rgba(0,0,0,0.45)",
          }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" fill="#1E46B0">
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        </span>
        <span
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            background: "rgba(4,10,23,0.6)",
            border: "1px solid rgba(255,255,255,0.2)",
            fontFamily: "var(--mont)",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#FFFFFF",
          }}
        >
          Watch the film · 0:40
        </span>
      </span>
    </button>
  );
}
