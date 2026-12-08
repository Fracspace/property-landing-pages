"use client";

import { useState } from "react";
import { ArrowUpRight } from "./icons";

const NAV_LINKS = [
  { href: "#why", label: "Why own", mobileLabel: "Why own" },
  { href: "#spaces", label: "The estate", mobileLabel: "The estate" },
  { href: "#numbers", label: "Numbers", mobileLabel: "Numbers" },
  { href: "#founding", label: "Founding", mobileLabel: "Founding offer" },
  { href: "#faqs", label: "FAQs", mobileLabel: "FAQs" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <a
          href="#top"
          aria-label="Fracspace home"
          onClick={closeMenu}
          style={{ display: "flex", alignItems: "center", minHeight: 44 }}
        >
          <img
            src="/assets/0233a7a620f91aecf3fbd1133ddc9a83.png"
            alt="Fracspace"
            style={{ height: 28, width: "auto", display: "block" }}
          />
        </a>

        <nav
          className="v4-navlinks"
          aria-label="Page sections"
          style={{
            display: "flex",
            gap: 30,
            fontFamily: "var(--mont)",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="v4-navcta btn-pill"
          href="#enquire"
          style={{
            minHeight: 46,
            padding: "0 8px 0 22px",
            fontFamily: "var(--sans)",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Get ownership pack
          <span className="btn-pill-icon" style={{ width: 32, height: 32 }}>
            <ArrowUpRight />
          </span>
        </a>

        <button
          className="v4-burger"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: 46,
            height: 46,
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.06)",
            color: "#FFFFFF",
            cursor: "pointer",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h10M4 17h16"} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          className="v4-mobilemenu"
          aria-label="Page sections"
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "8px 24px 28px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {NAV_LINKS.map((link, i) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className="mobile-link">
              {link.mobileLabel}
              <span style={{ fontSize: 12, color: "#9DBBFF" }}>0{i + 1}</span>
            </a>
          ))}
          <a
            href="#enquire"
            onClick={closeMenu}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 54,
              marginTop: 20,
              borderRadius: 999,
              background: "#FFFFFF",
              color: "#0B1F3A",
              textDecoration: "none",
              fontFamily: "var(--mont)",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Get ownership pack
          </a>
          <a
            href="tel:+919880626111"
            onClick={closeMenu}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 48,
              color: "#C9D4E8",
              textDecoration: "none",
              fontSize: 15,
            }}
          >
            Call +91 98806 26111
          </a>
        </nav>
      )}
    </header>
  );
}
