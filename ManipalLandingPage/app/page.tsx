import EnquiryForm from "@/components/EnquiryForm";
import Navbar from "@/components/Navbar";

const ACCENT = "#C9A86A";

const DOTS = Array.from({ length: 25 }, (_, i) => ({
  taken: i < 20,
  open: i >= 20,
  n: String(i + 1).padStart(2, "0"),
}));

const MARQUEE_ITEMS = [
  "Riverfront pool",
  "River-view deck",
  "Event lawn",
  "Riverfront café",
  "10 premium suites",
  "Bonfire zone",
  "Manipal, by the river",
];

const FAQS = [
  {
    q: "What exactly am I buying?",
    a: "One fraction, which is 1/25th ownership of Manipal River Club, a 2.88-acre riverfront recreational asset in Manipal.",
  },
  {
    q: "How much do I need to invest?",
    a: "Submit the enquiry form and our investment advisor will share pricing and the full investment brief with you.",
  },
  {
    q: "When do I start earning?",
    a: "You earn BROI during the construction phase. Once the club opens, quarterly distributions come from operating surplus. Your advisor will walk you through the projected figures.",
  },
  {
    q: "Who manages the club?",
    a: "Fracspace oversees the operations of the club.",
  },
];

export default function HomePage() {
  return (
    <div
      style={{
        width: "100%",
        fontFamily: "var(--font-manrope), system-ui, sans-serif",
        color: "#F4EFE6",
        background: "#0F1E1A",
        overflowX: "hidden",
      }}
    >
      {/* NAV (fixed) */}
      <Navbar />

      <div className="hero-bg">
        <img
          src="/assets/2de7fc3ad8b402f79f0ed3f35067835e.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "contrast(1.14) saturate(1.22) brightness(1.06)",
          }}
        />
        <div
          className="hero-shade"
          aria-hidden="true"
          style={{ position: "absolute", inset: 0 }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          {/* HERO */}
          <section
            id="top"
            style={{
              maxWidth: 1320,
              minHeight: 820,
              margin: "0 auto",
              padding: "150px 40px 72px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 56,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 56,
                alignItems: "center",
              }}
            >
              <div
                className="hero-copy"
                style={{
                  flex: "1 1 560px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-cormorant), serif",
                    fontWeight: 400,
                    fontSize: "clamp(50px, 6.2vw, 96px)",
                    lineHeight: 0.95,
                    letterSpacing: "-.02em",
                  }}
                >
                  Own a{" "}
                  <em style={{ fontStyle: "italic", color: ACCENT }}>
                    Riverfront
                  </em>
                  <br />
                  Club in Manipal.
                </h1>
                <p
                  style={{
                    margin: 0,
                    maxWidth: 540,
                    fontSize: 18,
                    lineHeight: 1.7,
                    color: "rgba(244,239,230,.9)",
                  }}
                >
                  Manipal River Club is a 2.88-acre premium recreational retreat
                  on the river. Co-own it through Fracspace. Share your details
                  and our investment advisor will walk you through pricing,
                  returns and the full brief.
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 14,
                    alignItems: "center",
                  }}
                >
                  <a
                    href="#enquire"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      minHeight: 56,
                      padding: "0 30px",
                      borderRadius: 999,
                      background: ACCENT,
                      color: "#0F1E1A",
                      textDecoration: "none",
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Reserve Your Fraction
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
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    paddingTop: 6,
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(5, 10px)",
                      gap: 4,
                    }}
                  >
                    {DOTS.map((d) => (
                      <span
                        key={d.n}
                        style={{
                          display: "block",
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: d.taken
                            ? "rgba(244,239,230,.35)"
                            : ACCENT,
                        }}
                      />
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      lineHeight: 1.45,
                      color: "rgba(244,239,230,.88)",
                    }}
                  >
                    <strong style={{ color: "#F4EFE6" }}>20 of 25</strong>{" "}
                    fractions already spoken for.
                    <br />
                    Only 5 remain.
                  </span>
                </div>
              </div>

              <div
                id="enquire"
                style={{
                  flex: "1 1 420px",
                  minWidth: 0,
                  display: "flex",
                  justifyContent: "center",
                  scrollMarginTop: 110,
                }}
              >
                <EnquiryForm />
              </div>
            </div>
          </section>

          {/* MARQUEE */}
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              borderTop: "1px solid rgba(226,201,148,.3)",
              background: "rgba(10,22,19,.5)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              overflow: "hidden",
              padding: "20px 0",
            }}
          >
            <div
              className="marquee"
              style={{
                display: "flex",
                width: "max-content",
                whiteSpace: "nowrap",
                fontFamily: "var(--font-cormorant), serif",
                fontSize: 32,
                lineHeight: 1,
                color: "#F4EFE6",
              }}
            >
              {[0, 1].map((dup) => (
                <span
                  key={dup}
                  style={{ display: "inline-flex", alignItems: "center" }}
                >
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 36,
                        paddingRight: 36,
                      }}
                    >
                      {item}
                      <span style={{ color: "#E2C994", fontSize: 22 }}>✦</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NUMBERS STRIP */}
      <section
        aria-label="The club at a glance"
        style={{
          background: "#F4EFE6",
          color: "#18231F",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: 200,
          }}
          aria-hidden="true"
        >
          <path
            d="M0 60 C240 20 480 100 720 60 S1200 20 1440 60"
            stroke="#7A5C24"
            strokeWidth="1"
            fill="none"
            opacity=".18"
          />
          <path
            d="M0 95 C240 55 480 135 720 95 S1200 55 1440 95"
            stroke="#7A5C24"
            strokeWidth="1"
            fill="none"
            opacity=".1"
          />
        </svg>
        <div
          style={{
            position: "relative",
            maxWidth: 1320,
            margin: "0 auto",
            padding: "96px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 20,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-cormorant), serif",
                fontWeight: 400,
                fontSize: "clamp(34px, 3.4vw, 48px)",
                lineHeight: 1.05,
              }}
            >
              The club, <em style={{ color: "#7A5C24" }}>at a glance.</em>
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 14,
                maxWidth: 380,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#545E59",
                    fontWeight: 600,
                  }}
                >
                  An offering by
                </span>
                <img
                  src="/assets/638d62eb90b263fab1d076ada54d5960.png"
                  alt="Fracspace"
                  style={{ height: 22, width: "auto", display: "block" }}
                />
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "#545E59",
                }}
              >
                A small, exclusive ownership circle on one of Manipal’s most
                scenic stretches of river.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 16,
            }}
          >
            <div
              style={{
                position: "relative",
                minHeight: 280,
                boxSizing: "border-box",
                padding: "30px 28px",
                borderRadius: 22,
                background: "#FBF8F2",
                border: "1px solid rgba(24,35,31,.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 28,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    border: "1px solid rgba(122,92,36,.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7A5C24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                    <path d="M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                    <path d="M6 13V8l6-4 6 4v5" />
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#7A5C24",
                  }}
                >
                  Land
                </span>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontVariantNumeric: "lining-nums",
                    fontFeatureSettings: "'lnum' 1",
                    fontWeight: 500,
                    fontSize: "clamp(64px, 6vw, 88px)",
                    lineHeight: 0.9,
                    letterSpacing: "-.02em",
                    color: "#18231F",
                  }}
                >
                  2.88
                  <span
                    style={{
                      fontSize: 26,
                      fontStyle: "italic",
                      color: "#7A5C24",
                      letterSpacing: 0,
                    }}
                  >
                    {" "}
                    acres
                  </span>
                </span>
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#545E59" }}
                >
                  Riverfront land in Manipal, Udupi
                </span>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 280,
                boxSizing: "border-box",
                padding: "30px 28px",
                borderRadius: 22,
                background: "#FBF8F2",
                border: "1px solid rgba(24,35,31,.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 28,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    border: "1px solid rgba(122,92,36,.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7A5C24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6" />
                    <path d="M3 18h18M3 21v-3M21 21v-3" />
                    <path d="M7 10V7a1 1 0 011-1h3a1 1 0 011 1v3" />
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#7A5C24",
                  }}
                >
                  Stay
                </span>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontVariantNumeric: "lining-nums",
                    fontFeatureSettings: "'lnum' 1",
                    fontWeight: 500,
                    fontSize: "clamp(64px, 6vw, 88px)",
                    lineHeight: 0.9,
                    letterSpacing: "-.02em",
                    color: "#18231F",
                  }}
                >
                  10
                  <span
                    style={{
                      fontSize: 26,
                      fontStyle: "italic",
                      color: "#7A5C24",
                      letterSpacing: 0,
                    }}
                  >
                    {" "}
                    suites
                  </span>
                </span>
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#545E59" }}
                >
                  Premium modular suites by the water
                </span>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 280,
                boxSizing: "border-box",
                padding: "30px 28px",
                borderRadius: 22,
                background: "#FBF8F2",
                border: "1px solid rgba(24,35,31,.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 28,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    border: "1px solid rgba(122,92,36,.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7A5C24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#7A5C24",
                  }}
                >
                  Amenities
                </span>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontVariantNumeric: "lining-nums",
                    fontFeatureSettings: "'lnum' 1",
                    fontWeight: 500,
                    fontSize: "clamp(64px, 6vw, 88px)",
                    lineHeight: 0.9,
                    letterSpacing: "-.02em",
                    color: "#18231F",
                  }}
                >
                  13
                </span>
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#545E59" }}
                >
                  Pool, café, river deck, event lawn and more
                </span>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 280,
                boxSizing: "border-box",
                padding: "30px 28px",
                borderRadius: 22,
                background: "#FBF8F2",
                border: "1px solid rgba(24,35,31,.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 28,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    border: "1px solid rgba(122,92,36,.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7A5C24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3v9l6.4 6.4" />
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#7A5C24",
                  }}
                >
                  Fractions
                </span>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontVariantNumeric: "lining-nums",
                    fontFeatureSettings: "'lnum' 1",
                    fontWeight: 500,
                    fontSize: "clamp(64px, 6vw, 88px)",
                    lineHeight: 0.9,
                    letterSpacing: "-.02em",
                    color: "#18231F",
                  }}
                >
                  25
                </span>
                <span
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#545E59" }}
                >
                  Equal co-ownership shares in the club
                </span>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 280,
                boxSizing: "border-box",
                padding: "30px 28px",
                borderRadius: 22,
                background: "#0F1E1A",
                color: "#F4EFE6",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
                overflow: "hidden",
                boxShadow: "0 30px 60px rgba(15,30,26,.22)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#E2C994",
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: ACCENT,
                    }}
                  />
                  Available now
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: 6,
                  maxWidth: 150,
                }}
              >
                {DOTS.map((d) => (
                  <span
                    key={d.n}
                    style={{
                      display: "block",
                      aspectRatio: "1",
                      borderRadius: "50%",
                      background: d.taken ? "rgba(244,239,230,.22)" : ACCENT,
                    }}
                  />
                ))}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontVariantNumeric: "lining-nums",
                    fontFeatureSettings: "'lnum' 1",
                    fontWeight: 500,
                    fontSize: "clamp(64px, 6vw, 88px)",
                    lineHeight: 0.9,
                    letterSpacing: "-.02em",
                    color: ACCENT,
                  }}
                >
                  5
                  <span
                    style={{
                      fontSize: 26,
                      fontStyle: "italic",
                      color: "rgba(244,239,230,.8)",
                      letterSpacing: 0,
                    }}
                  >
                    {" "}
                    of 25 left
                  </span>
                </span>
                <span
                  style={{
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: "rgba(244,239,230,.75)",
                  }}
                >
                  20 fractions already spoken for
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{ background: "#FBF8F2", color: "#18231F", overflow: "hidden" }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 40,
            }}
          >
            <div
              style={{
                flex: "1 1 620px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: "#7A5C24",
                  fontWeight: 700,
                }}
              >
                The Property
                <svg
                  width="14"
                  height="8"
                  viewBox="0 0 28 8"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: "clamp(44px, 5.6vw, 84px)",
                  lineHeight: 0.98,
                  letterSpacing: "-.015em",
                }}
              >
                A riverfront escape built for Manipal’s{" "}
                <em style={{ color: "#7A5C24" }}>busiest visitors.</em>
              </h2>
            </div>
            <p
              style={{
                flex: "0 1 380px",
                margin: 0,
                fontSize: 16,
                lineHeight: 1.75,
                color: "#3C4642",
              }}
            >
              Every year, Manipal hosts thousands of students, visiting parents,
              alumni reunions, corporate off-sites and weekend travellers heading
              to Udupi and the coast.
            </p>
          </div>

          <div style={{ position: "relative" }}>
            <figure
              style={{
                margin: 0,
                position: "relative",
                height: "clamp(520px, 52vw, 680px)",
                borderRadius: 28,
                overflow: "hidden",
                background: "#DCD1BB",
              }}
            >
              <img
                src="/assets/1deeb9a7b9b2827069c0d33a81af432d.png"
                alt="Riverside pavilion with dining tables and a stone path leading down to the river"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 24,
                  top: 24,
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "rgba(11,23,20,.6)",
                  color: "#F4EFE6",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                }}
              >
                Artist’s impression
              </span>
              <dl
                style={{
                  position: "absolute",
                  left: 20,
                  right: 20,
                  bottom: 20,
                  margin: 0,
                  padding: "22px 0",
                  borderRadius: 20,
                  background: "rgba(12,26,22,.5)",
                  backdropFilter: "blur(18px) saturate(140%)",
                  WebkitBackdropFilter: "blur(18px) saturate(140%)",
                  border: "1px solid rgba(255,255,255,.2)",
                  display: "flex",
                  flexWrap: "wrap",
                  rowGap: 18,
                }}
              >
                <div
                  style={{
                    flex: "1 1 180px",
                    padding: "6px 24px",
                    borderRight: "1px solid rgba(255,255,255,.18)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <dt
                    style={{
                      fontSize: 11,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(244,239,230,.75)",
                    }}
                  >
                    Asset type
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 24,
                      lineHeight: 1.15,
                      color: "#F4EFE6",
                      fontVariantNumeric: "lining-nums",
                    }}
                  >
                    Club / Recreational
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 180px",
                    padding: "6px 24px",
                    borderRight: "1px solid rgba(255,255,255,.18)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <dt
                    style={{
                      fontSize: 11,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(244,239,230,.75)",
                    }}
                  >
                    Land area
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 24,
                      lineHeight: 1.15,
                      color: "#F4EFE6",
                      fontVariantNumeric: "lining-nums",
                    }}
                  >
                    2.88 acres
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 180px",
                    padding: "6px 24px",
                    borderRight: "1px solid rgba(255,255,255,.18)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <dt
                    style={{
                      fontSize: 11,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(244,239,230,.75)",
                    }}
                  >
                    Location
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 24,
                      lineHeight: 1.15,
                      color: "#F4EFE6",
                      fontVariantNumeric: "lining-nums",
                    }}
                  >
                    Manipal, Udupi
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 180px",
                    padding: "6px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <dt
                    style={{
                      fontSize: 11,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(244,239,230,.75)",
                    }}
                  >
                    Structure
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 24,
                      lineHeight: 1.15,
                      color: "#F4EFE6",
                      fontVariantNumeric: "lining-nums",
                    }}
                  >
                    25 equal fractions
                  </dd>
                </div>
              </dl>
            </figure>
            <div
              className="spin-badge"
              aria-hidden="true"
              style={{
                position: "absolute",
                right: "clamp(16px, 5vw, 64px)",
                top: -64,
                width: 140,
                height: 140,
                borderRadius: "50%",
                background: "#0F1E1A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 20px 40px rgba(15,30,26,.25)",
              }}
            >
              <svg
                className="spin-ring"
                width="140"
                height="140"
                viewBox="0 0 140 140"
                style={{ position: "absolute", inset: 0 }}
              >
                <defs>
                  <path
                    id="badgeCircle"
                    d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"
                  />
                </defs>
                <text
                  fill="#E2C994"
                  fontFamily="var(--font-manrope), sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="3.2"
                >
                  <textPath href="#badgeCircle">
                    RIVERFRONT · MANIPAL · 2.88 ACRES ·{" "}
                  </textPath>
                </text>
              </svg>
              <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
                <path
                  d="M8 24c4-3 8-3 12 0s8 3 12 0"
                  stroke="#C9A86A"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 29c4-3 8-3 12 0s8 3 12 0"
                  stroke="#C9A86A"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity=".55"
                />
                <path
                  d="M14 19V13l6-4 6 4v6"
                  stroke="#C9A86A"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "48px 80px",
              alignItems: "flex-start",
            }}
          >
            <blockquote
              style={{
                flex: "1 1 560px",
                minWidth: 0,
                margin: 0,
                position: "relative",
                paddingLeft: 0,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: "block",
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 140,
                  lineHeight: 0.6,
                  height: 56,
                  color: "#7A5C24",
                  opacity: 0.5,
                }}
              >
                “
              </span>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: "clamp(30px, 3.2vw, 46px)",
                  lineHeight: 1.18,
                }}
              >
                A town this busy deserves a place to slow down,{" "}
                <span style={{ color: "#7A5C24" }}>right by the river.</span>
              </p>
            </blockquote>
            <div
              style={{
                flex: "1 1 360px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 22,
                paddingTop: 40,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.75,
                  color: "#3C4642",
                }}
              >
                <strong style={{ fontWeight: 700, color: "#18231F" }}>
                  Manipal River Club fills that gap.
                </strong>{" "}
                It sits on 2.88 acres of riverfront land and will offer 10
                premium modular suites, a riverfront café, a pool, an event lawn
                and more.
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.75,
                  color: "#3C4642",
                }}
              >
                It is built to stay busy all year round.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEMAND */}
      <section style={{ background: "#0F1E1A" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 56,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 680,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: ACCENT,
                  fontWeight: 700,
                }}
              >
                Who Will Use It
                <svg
                  width="14"
                  height="8"
                  viewBox="0 0 28 8"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: "clamp(40px, 4.6vw, 68px)",
                  lineHeight: 1.02,
                }}
              >
                Built-in demand,{" "}
                <em style={{ color: ACCENT }}>all year round.</em>
              </h2>
            </div>
            <p
              style={{
                margin: 0,
                maxWidth: 380,
                fontSize: 16,
                lineHeight: 1.7,
                color: "rgba(244,239,230,.72)",
              }}
            >
              Four steady streams of guests keep a university town by the coast
              busy through every season.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 1,
              background: "rgba(244,239,230,.14)",
              border: "1px solid rgba(244,239,230,.14)",
              borderRadius: 20,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                background: "#0F1E1A",
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                minHeight: 300,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 18,
                  color: "rgba(244,239,230,.6)",
                }}
              >
                i.
              </span>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A86A"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 9l10-5 10 5-10 5z" />
                <path d="M6 11v5c2 2 10 2 12 0v-5" />
                <path d="M22 9v6" />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.1,
                }}
              >
                Students &amp; visiting families
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "rgba(244,239,230,.72)",
                }}
              >
                Parents visiting during admissions, convocations and weekends.
              </p>
            </div>

            <div
              style={{
                background: "#0F1E1A",
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                minHeight: 300,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 18,
                  color: "rgba(244,239,230,.6)",
                }}
              >
                ii.
              </span>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A86A"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="3" />
                <circle cx="16" cy="8" r="3" />
                <path d="M2 20c0-3 3-5 6-5s6 2 6 5" />
                <path d="M14 15.2c.6-.1 1.3-.2 2-.2 3 0 6 2 6 5" />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.1,
                }}
              >
                Alumni groups
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "rgba(244,239,230,.72)",
                }}
              >
                Reunions and batch meet-ups.
              </p>
            </div>

            <div
              style={{
                background: "#0F1E1A",
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                minHeight: 300,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 18,
                  color: "rgba(244,239,230,.6)",
                }}
              >
                iii.
              </span>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A86A"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
                <path d="M3 13h18" />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.1,
                }}
              >
                Corporate off-sites
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "rgba(244,239,230,.72)",
                }}
              >
                Team retreats close to the coast.
              </p>
            </div>

            <div
              style={{
                background: "#0F1E1A",
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                minHeight: 300,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 18,
                  color: "rgba(244,239,230,.6)",
                }}
              >
                iv.
              </span>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A86A"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 16c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                <path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                <circle cx="16" cy="7" r="3" />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.1,
                }}
              >
                Weekend travellers
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "rgba(244,239,230,.72)",
                }}
              >
                A stopover for people visiting Udupi, Malpe and Karkala.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" style={{ background: "#F4EFE6", color: "#18231F" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 720,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: "#7A5C24",
                  fontWeight: 700,
                }}
              >
                Amenities
                <svg
                  width="14"
                  height="8"
                  viewBox="0 0 28 8"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: "clamp(40px, 4.6vw, 68px)",
                  lineHeight: 1.02,
                }}
              >
                Everything a premium retreat{" "}
                <em style={{ color: "#7A5C24" }}>needs.</em>
              </h2>
            </div>
            <span
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(90px, 11vw, 160px)",
                lineHeight: 0.8,
                color: "#7A5C24",
                fontStyle: "italic",
              }}
            >
              13
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <figure
              style={{
                margin: 0,
                flex: "2 1 480px",
                position: "relative",
                height: 440,
                borderRadius: 20,
                overflow: "hidden",
                background: "#DCD1BB",
              }}
            >
              <img
                src="/assets/e999c7c8a4bd74c19b999147c8afd0e7.png"
                alt="Wooden river-view deck lined with cushioned loungers at sunset"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <figcaption
                style={{
                  position: "absolute",
                  left: 20,
                  bottom: 20,
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "rgba(11,23,20,.72)",
                  color: "#F4EFE6",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                }}
              >
                River-view deck
              </figcaption>
            </figure>
            <figure
              style={{
                margin: 0,
                flex: "1 1 260px",
                position: "relative",
                height: 440,
                borderRadius: "160px 160px 20px 20px",
                overflow: "hidden",
                background: "#E6DDCB",
              }}
            >
              <img
                src="/assets/4f3c3726242b987e89ecb3975072494a.png"
                alt="Open-sided riverfront café lounge with sofas and dining tables"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <figcaption
                style={{
                  position: "absolute",
                  left: 20,
                  bottom: 20,
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "rgba(11,23,20,.72)",
                  color: "#F4EFE6",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                }}
              >
                Riverfront café &amp; lounge
              </figcaption>
            </figure>
            <figure
              style={{
                margin: 0,
                flex: "1.4 1 320px",
                position: "relative",
                height: 440,
                borderRadius: 20,
                overflow: "hidden",
                background: "#DCD1BB",
              }}
            >
              <img
                src="/assets/be7a8aac1cb3214aa24eedff18bb5eb7.png"
                alt="Lantern-lit event lawn sloping down to the river at sunset"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <figcaption
                style={{
                  position: "absolute",
                  left: 20,
                  bottom: 20,
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "rgba(11,23,20,.72)",
                  color: "#F4EFE6",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                }}
              >
                Event &amp; celebration lawn
              </figcaption>
            </figure>
          </div>

          <ol
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              columnGap: 48,
            }}
          >
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6" />
                  <path d="M3 18h18M3 21v-3M21 21v-3" />
                  <path d="M7 10V8a1 1 0 011-1h3a1 1 0 011 1v2" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                10 Premium Modular Suites
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 9h12v5a5 5 0 01-5 5H9a5 5 0 01-5-5z" />
                  <path d="M16 10h2a2 2 0 010 4h-2" />
                  <path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Riverfront Café &amp; Social Lounge
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                  <path d="M2 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                  <path d="M8 12V5a2 2 0 014 0M16 12V5a2 2 0 00-4 0" />
                  <path d="M8 8h8" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Swimming Pool
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="7" r="3" />
                  <path d="M3 14h18" />
                  <path d="M5 14v6M19 14v6M12 14v6" />
                  <path d="M12 1v1M5 4l1 1M19 4l-1 1" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                River-View Deck
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="12" rx="1.5" />
                  <path d="M10 8l4 2-4 2z" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Screening Lounge
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z" />
                  <path d="M12 6v14" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Study Zones
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 21l3-11 8 8z" />
                  <path d="M14 4l1 2M19 7l-2 1M17 3l-1 3" />
                  <path d="M12 9c1-2 3-2 4-1" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Event &amp; Celebration Lawn
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3c1 3 5 5 5 9a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-5 1-8z" />
                  <path d="M5 21l14-3M19 21L5 18" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Barbecue &amp; Bonfire Zone
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Multipurpose Activity Court
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 14h16M6 14v5M18 14v5M5 10h14v4H5z" />
                  <path d="M12 10c0-3 2-5 5-6-1 3-2 5-5 6z" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Landscaped Riverfront Seating
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 17h16" />
                  <path d="M5 17a7 7 0 0114 0" />
                  <path d="M12 8V6M10 6h4" />
                  <path d="M3 20h18" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Reception, Kitchen &amp; Back-Office
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="3" width="16" height="18" rx="3" />
                  <path d="M10 16V8h3a2.5 2.5 0 010 5h-3" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                Adequate Parking
              </span>
            </li>

            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 0",
                borderBottom: "1px solid rgba(24,35,31,.16)",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#FBF8F2",
                  border: "1px solid rgba(122,92,36,.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 25,
                  lineHeight: 1.2,
                  fontVariantNumeric: "lining-nums",
                }}
              >
                24x7 Security
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" style={{ background: "#0F1E1A" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 720,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: ACCENT,
                  fontWeight: 700,
                }}
              >
                Location
                <svg
                  width="14"
                  height="8"
                  viewBox="0 0 28 8"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: "clamp(40px, 4.6vw, 68px)",
                  lineHeight: 1.02,
                }}
              >
                At the heart of{" "}
                <em style={{ color: ACCENT }}>coastal Karnataka.</em>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.7,
                  color: "rgba(244,239,230,.74)",
                }}
              >
                Manipal is a university town with steady footfall all year. Some
                of the region’s most visited spots are a short drive away.
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/GtcjD5YftFWPmQQ16"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                minHeight: 52,
                padding: "0 26px",
                borderRadius: 999,
                border: `1px solid ${ACCENT}`,
                color: ACCENT,
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              View on Google Maps
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 0,
            }}
          >
            <div
              style={{
                padding: "32px 28px 28px 0",
                borderTop: "1px solid rgba(201,168,106,.45)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  marginTop: -40,
                  borderRadius: "50%",
                  background: ACCENT,
                  boxShadow: "0 0 0 6px rgba(201,168,106,.2)",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 56,
                  lineHeight: 1,
                }}
              >
                0 <span style={{ fontSize: 22 }}>km</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>
                Manipal River Club
              </span>
              <span style={{ fontSize: 14, color: "rgba(244,239,230,.7)" }}>
                Manipal, Udupi
              </span>
            </div>

            <div
              style={{
                padding: "32px 28px 28px 0",
                borderTop: "1px solid rgba(201,168,106,.45)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  marginTop: -39,
                  borderRadius: "50%",
                  background: "#0F1E1A",
                  border: "1.5px solid #C9A86A",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 56,
                  lineHeight: 1,
                }}
              >
                13 <span style={{ fontSize: 22 }}>km</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>Arbi Falls</span>
              <span style={{ fontSize: 14, color: "rgba(244,239,230,.7)" }}>
                Monsoon-fed cascade
              </span>
            </div>

            <div
              style={{
                padding: "32px 28px 28px 0",
                borderTop: "1px solid rgba(201,168,106,.45)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  marginTop: -39,
                  borderRadius: "50%",
                  background: "#0F1E1A",
                  border: "1.5px solid #C9A86A",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 56,
                  lineHeight: 1,
                }}
              >
                16 <span style={{ fontSize: 22 }}>km</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>
                Udupi Sri Krishna Temple
              </span>
              <span style={{ fontSize: 14, color: "rgba(244,239,230,.7)" }}>
                Pilgrimage landmark
              </span>
            </div>

            <div
              style={{
                padding: "32px 28px 28px 0",
                borderTop: "1px solid rgba(201,168,106,.45)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  marginTop: -39,
                  borderRadius: "50%",
                  background: "#0F1E1A",
                  border: "1.5px solid #C9A86A",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 56,
                  lineHeight: 1,
                }}
              >
                20 <span style={{ fontSize: 22 }}>km</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>Malpe Beach</span>
              <span style={{ fontSize: 14, color: "rgba(244,239,230,.7)" }}>
                The coast
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="reserve" style={{ background: "#F4EFE6", color: "#18231F" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 760,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: "#7A5C24",
                  fontWeight: 700,
                }}
              >
                How It Works
                <svg
                  width="14"
                  height="8"
                  viewBox="0 0 28 8"
                  fill="none"
                  stroke="#7A5C24"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: "clamp(40px, 4.6vw, 68px)",
                  lineHeight: 1.02,
                }}
              >
                Co-own in <em style={{ color: "#7A5C24" }}>four simple steps.</em>
              </h2>
            </div>
            <a
              href="#enquire"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                minHeight: 54,
                padding: "0 28px",
                borderRadius: 999,
                background: "#0F1E1A",
                color: "#F4EFE6",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              Start with step one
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
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <div style={{ position: "relative" }}>
            <svg
              className="steps-wave"
              viewBox="0 0 1240 64"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                left: 32,
                right: 32,
                top: 0,
                width: "calc(100% - 64px)",
                height: 64,
              }}
              aria-hidden="true"
            >
              <path
                d="M0 32 C110 4 200 60 310 32 S510 4 620 32 S820 60 930 32 S1130 4 1240 32"
                stroke="#7A5C24"
                strokeWidth="1.4"
                strokeDasharray="2 7"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <ol
              style={{
                position: "relative",
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: 20,
              }}
            >
              <li
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#0F1E1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 0 8px #F4EFE6",
                  }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E2C994"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
                  </svg>
                </span>
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    padding: "30px 28px 32px",
                    borderRadius: 24,
                    background: "#FBF8F2",
                    border: "1px solid rgba(24,35,31,.12)",
                    color: "#18231F",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    minHeight: 300,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 14,
                      top: -6,
                      fontFamily: "var(--font-cormorant), serif",
                      fontVariantNumeric: "lining-nums",
                      fontSize: 140,
                      lineHeight: 1,
                      fontWeight: 500,
                      color: "transparent",
                      WebkitTextStroke: "1px #7A5C24",
                      opacity: 0.55,
                    }}
                  >
                    01
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "#7A5C24",
                    }}
                  >
                    Step 01
                  </span>
                  <h3
                    style={{
                      position: "relative",
                      margin: 0,
                      paddingTop: 70,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 30,
                      fontWeight: 500,
                      lineHeight: 1.08,
                    }}
                  >
                    Enquire
                  </h3>
                  <p
                    style={{
                      position: "relative",
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "#3C4642",
                    }}
                  >
                    Fill in the form and our investment advisor will call you
                    with pricing and the full investment brief.
                  </p>
                </div>
              </li>

              <li
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#0F1E1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 0 8px #F4EFE6",
                  }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E2C994"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="15" r="4" />
                    <path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2" />
                  </svg>
                </span>
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    padding: "30px 28px 32px",
                    borderRadius: 24,
                    background: "#FBF8F2",
                    border: "1px solid rgba(24,35,31,.12)",
                    color: "#18231F",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    minHeight: 300,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 14,
                      top: -6,
                      fontFamily: "var(--font-cormorant), serif",
                      fontVariantNumeric: "lining-nums",
                      fontSize: 140,
                      lineHeight: 1,
                      fontWeight: 500,
                      color: "transparent",
                      WebkitTextStroke: "1px #7A5C24",
                      opacity: 0.55,
                    }}
                  >
                    02
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "#7A5C24",
                    }}
                  >
                    Step 02
                  </span>
                  <h3
                    style={{
                      position: "relative",
                      margin: 0,
                      paddingTop: 70,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 30,
                      fontWeight: 500,
                      lineHeight: 1.08,
                    }}
                  >
                    Complete your investment
                  </h3>
                  <p
                    style={{
                      position: "relative",
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "#3C4642",
                    }}
                  >
                    Reserve your fraction and complete your investment, with
                    your advisor guiding you through each step.
                  </p>
                </div>
              </li>

              <li
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#0F1E1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 0 8px #F4EFE6",
                  }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E2C994"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 21h18M6 21V10l6-4 6 4v11" />
                    <path d="M10 21v-5h4v5" />
                    <path d="M12 6V2" />
                  </svg>
                </span>
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    padding: "30px 28px 32px",
                    borderRadius: 24,
                    background: "#FBF8F2",
                    border: "1px solid rgba(24,35,31,.12)",
                    color: "#18231F",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    minHeight: 300,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 14,
                      top: -6,
                      fontFamily: "var(--font-cormorant), serif",
                      fontVariantNumeric: "lining-nums",
                      fontSize: 140,
                      lineHeight: 1,
                      fontWeight: 500,
                      color: "transparent",
                      WebkitTextStroke: "1px #7A5C24",
                      opacity: 0.55,
                    }}
                  >
                    03
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "#7A5C24",
                    }}
                  >
                    Step 03
                  </span>
                  <h3
                    style={{
                      position: "relative",
                      margin: 0,
                      paddingTop: 70,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 30,
                      fontWeight: 500,
                      lineHeight: 1.08,
                    }}
                  >
                    Earn during construction
                  </h3>
                  <p
                    style={{
                      position: "relative",
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "#3C4642",
                    }}
                  >
                    Receive BROI until the project is complete.
                  </p>
                </div>
              </li>

              <li
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#C9A86A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 0 8px #F4EFE6",
                  }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0F1E1A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                    <circle cx="12" cy="9" r="4" />
                    <path d="M12 7.5v3M10.8 9h2.4" />
                  </svg>
                </span>
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    padding: "30px 28px 32px",
                    borderRadius: 24,
                    background: "#0F1E1A",
                    border: "1px solid rgba(201,168,106,.4)",
                    color: "#F4EFE6",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    minHeight: 300,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 14,
                      top: -6,
                      fontFamily: "var(--font-cormorant), serif",
                      fontVariantNumeric: "lining-nums",
                      fontSize: 140,
                      lineHeight: 1,
                      fontWeight: 500,
                      color: "transparent",
                      WebkitTextStroke: "1px #C9A86A",
                      opacity: 0.55,
                    }}
                  >
                    04
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "#E2C994",
                    }}
                  >
                    Step 04
                  </span>
                  <h3
                    style={{
                      position: "relative",
                      margin: 0,
                      paddingTop: 70,
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 30,
                      fontWeight: 500,
                      lineHeight: 1.08,
                    }}
                  >
                    Earn from operations
                  </h3>
                  <p
                    style={{
                      position: "relative",
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "rgba(244,239,230,.78)",
                    }}
                  >
                    Get quarterly distributions from operating surplus once the
                    club opens.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        style={{
          background: "#FBF8F2",
          borderTop: "1px solid rgba(24,35,31,.08)",
          color: "#18231F",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "128px 40px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: 72,
          }}
        >
          <div
            style={{
              flex: "1 1 340px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontSize: 12,
                letterSpacing: ".24em",
                textTransform: "uppercase",
                color: "#7A5C24",
                fontWeight: 700,
              }}
            >
              FAQ
              <svg
                width="14"
                height="8"
                viewBox="0 0 28 8"
                fill="none"
                stroke="#7A5C24"
                strokeWidth="1.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M1 4c3-3 6-3 9 0s6 3 9 0 6-3 8-1" />
              </svg>
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-cormorant), serif",
                fontWeight: 400,
                fontSize: "clamp(40px, 4.6vw, 68px)",
                lineHeight: 1.02,
              }}
            >
              Questions, <em style={{ color: "#7A5C24" }}>answered.</em>
            </h2>
          </div>

          <div
            style={{
              flex: "2 1 560px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              borderTop: "1px solid rgba(24,35,31,.2)",
            }}
          >
            {FAQS.map((f) => (
              <details
                key={f.q}
                style={{ borderBottom: "1px solid rgba(24,35,31,.2)" }}
              >
                <summary
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 24,
                    padding: "26px 0",
                    minHeight: 44,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 27,
                      lineHeight: 1.2,
                    }}
                  >
                    {f.q}
                  </span>
                  <svg
                    className="faq-plus"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7A5C24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none" }}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p
                  style={{
                    margin: "0 0 28px",
                    maxWidth: 640,
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "#3C4642",
                  }}
                >
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="cta-bg"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            right: -40,
            top: 40,
            fontFamily: "var(--font-cormorant), serif",
            fontVariantNumeric: "lining-nums",
            fontSize: "clamp(320px, 38vw, 560px)",
            lineHeight: 0.8,
            fontWeight: 500,
            color: "transparent",
            WebkitTextStroke: "1px rgba(226,201,148,.28)",
            pointerEvents: "none",
          }}
        >
          5
        </span>
        <div
          style={{
            position: "relative",
            maxWidth: 1320,
            margin: "0 auto",
            padding: "150px 40px 110px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: 64,
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: "1 1 560px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 30,
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                fontSize: 12,
                letterSpacing: ".24em",
                textTransform: "uppercase",
                color: "#E2C994",
                fontWeight: 700,
              }}
            >
              <span
                className="pulse-dot"
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#E2C994",
                }}
              />
              Only 5 fractions left
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-cormorant), serif",
                fontWeight: 400,
                fontSize: "clamp(56px, 7.4vw, 116px)",
                lineHeight: 0.9,
                letterSpacing: "-.025em",
                color: "#F4EFE6",
                textShadow: "0 4px 30px rgba(0,0,0,.35)",
              }}
            >
              Don’t miss
              <br />
              <em style={{ color: ACCENT }}>the river.</em>
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: 520,
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(244,239,230,.88)",
              }}
            >
              Twenty of the 25 fractions are already spoken for. Share your
              details and our investment advisor will call you with pricing,
              returns and everything you need to co-own Manipal’s premium
              riverfront club.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <a
                href="#enquire"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 18,
                  minHeight: 60,
                  padding: "0 8px 0 30px",
                  borderRadius: 999,
                  background: ACCENT,
                  color: "#0F1E1A",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 16,
                  boxShadow: "0 16px 36px rgba(201,168,106,.3)",
                }}
              >
                Reserve My Fraction
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    background: "#0F1E1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E2C994"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a
                id="advisor"
                href="#enquire"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  minHeight: 60,
                  padding: "0 28px",
                  borderRadius: 999,
                  background: "rgba(10,22,19,.4)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(244,239,230,.4)",
                  color: "#F4EFE6",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: 16,
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
                </svg>
                Talk to an Investment Advisor
              </a>
            </div>
          </div>

          <div
            style={{
              flex: "0 1 420px",
              minWidth: 0,
              boxSizing: "border-box",
              padding: 32,
              borderRadius: 28,
              background:
                "linear-gradient(160deg, rgba(255,255,255,.16), rgba(12,26,22,.55))",
              backdropFilter: "blur(22px) saturate(150%)",
              WebkitBackdropFilter: "blur(22px) saturate(150%)",
              border: "1px solid rgba(255,255,255,.22)",
              boxShadow:
                "0 40px 90px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.25)",
              color: "#F4EFE6",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "#E2C994",
                  fontWeight: 700,
                }}
              >
                Ownership board
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontVariantNumeric: "lining-nums",
                  fontSize: 22,
                }}
              >
                20
                <span style={{ color: "rgba(244,239,230,.7)" }}>
                  {" "}
                  / 25 taken
                </span>
              </span>
            </div>
            <div
              role="img"
              aria-label="20 of 25 fractions spoken for, 5 available"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                gap: 8,
              }}
            >
              {DOTS.map((d) =>
                d.taken ? (
                  <span
                    key={d.n}
                    style={{
                      aspectRatio: "1",
                      borderRadius: 12,
                      background: "rgba(255,255,255,.08)",
                      border: "1px solid rgba(255,255,255,.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(244,239,230,.5)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {d.n}
                  </span>
                ) : (
                  <span
                    key={d.n}
                    className="tile-open"
                    style={{
                      aspectRatio: "1",
                      borderRadius: 12,
                      background: "#E2C994",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#0F1E1A",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {d.n}
                  </span>
                )
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 18,
                fontSize: 13,
                color: "rgba(244,239,230,.85)",
              }}
            >
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 4,
                    background: "rgba(255,255,255,.14)",
                    border: "1px solid rgba(255,255,255,.25)",
                  }}
                />
                Spoken for
              </span>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 4,
                    background: "#E2C994",
                  }}
                />
                Available now
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#0B1714",
          borderTop: "1px solid rgba(226,201,148,.18)",
          color: "rgba(244,239,230,.75)",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "80px 40px 0",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "48px 40px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 24,
                gridColumn: "span 1",
                minWidth: 0,
              }}
            >
              <img
                src="/assets/e04a6cd170c03fee6658bd7ba7cc5d6d.png"
                alt="Fracspace"
                style={{
                  height: 40,
                  width: "auto",
                  alignSelf: "flex-start",
                  display: "block",
                }}
              />
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7 }}>
                Fracspace offers innovative fractional investment opportunities,
                allowing you to own a share of luxury properties and unique real
                estate projects.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                <a
                  href="https://www.instagram.com/fracspace/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fracspace on Instagram"
                  className="social"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/p/Fracspace-100085853381915/?_rdr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fracspace on Facebook"
                  className="social"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M13 21v-8h3M13 13v-2a2 2 0 012-2h1.5M10.5 13H13" />
                  </svg>
                </a>
                <a
                  href="https://api.whatsapp.com/send/?phone=919880626111&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fracspace on WhatsApp"
                  className="social"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z" />
                    <path d="M9 9c0 3 2 5.5 5.5 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@FracspaceLimited"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fracspace on YouTube"
                  className="social"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                    <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>

            <nav
              aria-label="Quick links"
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <h3 className="foot-h">Quick links</h3>
              <a href="#about" className="foot-link">
                The Club
              </a>
              <a href="#amenities" className="foot-link">
                Amenities
              </a>
              <a href="#location" className="foot-link">
                Location
              </a>
              <a href="#faq" className="foot-link">
                FAQ
              </a>
            </nav>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                minWidth: 0,
              }}
            >
              <h3 className="foot-h">Contact</h3>
              <address
                style={{ fontStyle: "normal", fontSize: 15, lineHeight: 1.7 }}
              >
                4th Floor, Dreamscape Hotel, MLA Colony, NBT Nagar, Road No.
                12, Banjara Hills, Hyderabad, Telangana, 500034
              </address>
              <a href="mailto:support@fracspace.com" className="foot-link">
                support@fracspace.com
              </a>
              <span
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 12px",
                  fontSize: 15,
                }}
              >
                <a
                  href="tel:+919880626111"
                  className="foot-link"
                  style={{ fontVariantNumeric: "lining-nums" }}
                >
                  +91 98806 26111
                </a>
                <span aria-hidden="true">·</span>
                <a href="tel:+919154867608" className="foot-link">
                  +91 91548 67608
                </a>
              </span>
            </div>

            <nav
              aria-label="Legal"
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <h3 className="foot-h">Legal</h3>
              <a
                href="https://www.fracspace.com/termsofuse/"
                target="_blank"
                rel="noopener noreferrer"
                className="foot-link"
              >
                Terms of service
              </a>
              <a
                href="https://www.fracspace.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="foot-link"
              >
                Privacy policy
              </a>
              <a
                href="https://www.fracspace.com/refundpolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="foot-link"
              >
                Refund policy
              </a>
            </nav>
          </div>

          <div
            style={{
              marginTop: 56,
              padding: "24px 0 32px",
              borderTop: "1px solid rgba(244,239,230,.1)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              fontSize: 13,
              color: "rgba(244,239,230,.62)",
            }}
          >
            <span>Copyright 2026. All rights reserved by Fracspace.</span>
            <span
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: 16,
                color: "rgba(244,239,230,.75)",
              }}
            >
              Manipal River Club
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
