"use client";

import { useState } from "react";

const NAV_LINKS = [
  { href: "#about", label: "The Club" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="nav-pill">
        <a
          href="#top"
          aria-label="Fracspace — Manipal River Club"
          className="nav-brand"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/assets/e04a6cd170c03fee6658bd7ba7cc5d6d.png"
            alt="Fracspace"
            className="nav-logo"
          />
          <span aria-hidden="true" className="nav-divider" />
          <span className="nav-title">Manipal River Club</span>
        </a>

        <nav aria-label="Primary" className="nav-actions">
          <span className="nav-links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link-item">
                {link.label}
              </a>
            ))}
          </span>

          <a
            href="#enquire"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Enquire Now
          </a>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="nav-mobile-drawer">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
