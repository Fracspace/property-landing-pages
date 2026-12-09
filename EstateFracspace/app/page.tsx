import { Fragment } from "react";
import Header from "@/components/Header";
import EnquiryForm from "@/components/EnquiryForm";
import { PillLink } from "@/components/icons";

const PHONE_DISPLAY = "+91 98806 26111";
const PHONE_HREF = "tel:+919880626111";

const WHY_POINTS = [
  {
    title: "Earn while it's built",
    text: "8% p.a. BROI on your investment through construction, right up to completion.",
  },
  {
    title: "Quarterly income",
    text: "1/30 of net distributable income per frac, with proposed quarterly payouts.",
  },
  {
    title: "Share the upside",
    text: "A proportionate share of net sale proceeds when the asset is resold or sold.",
  },
  {
    title: "Your own escape",
    text: "A private retreat for weekends, celebrations and stays with the people you love.",
  },
];

const SPACES = [
  {
    label: "Living",
    light: "A grand room.",
    bold: "An intimate retreat.",
    tags: ["Double-height living", "Mezzanine lounge"],
    img: "/assets/8cce6e4903177892179bf716cb5a0d7f.jpg",
    alt: "Double-height living room seen from the mezzanine",
  },
  {
    label: "Hosting",
    light: "The art of",
    bold: "hosting.",
    tags: ["Island kitchen", "A table for everyone", "Late-night bar"],
    img: "/assets/43034613771f579b82e3bc30d2bb3a62.jpg",
    alt: "Long dining table beside the pool windows",
  },
  {
    label: "Suites",
    light: "A quieter kind",
    bold: "of luxury.",
    tags: ["Three proposed suites", "Private bathrooms"],
    img: "/assets/7f59b671f88c8a30bf2d24cb6af17468.jpg",
    alt: "Suite bedroom with brick wall and tall windows",
  },
  {
    label: "Dressing",
    light: "Space for",
    bold: "everything.",
    tags: ["Walk-in dressing storage"],
    img: "/assets/9441a6261d34b1a9e87208b20b53bc61.jpg",
    alt: "Walk-in dressing room with glass wardrobes",
  },
  {
    label: "Leisure",
    light: "Room for",
    bold: "your passion.",
    tags: ["Two-car gallery parking", "Gym & activity space"],
    img: "/assets/2125f201c6ef119f484a3aab6e19fb76.jpg",
    alt: "Two-car gallery garage behind glass",
  },
  {
    label: "Outdoors",
    light: "Your own place",
    bold: "to escape.",
    tags: ["Pool & outdoor deck", "Landscaped lawn"],
    img: "/assets/eaf15bd0bf626702c246aeec6575917d.jpg",
    alt: "Aerial view of the estate among trees",
  },
];

const PRESS = [
  {
    name: "Deccan Chronicle",
    src: "/assets/press/deccan-chronicle.png",
    href: "https://www.deccanchronicle.com/general/fracspace-revolutionizes-real-estate-ownership-with-mobile-app-897133",
  },
  {
    name: "The Enterprise World",
    src: "/assets/press/enterprise-world.png",
    href: "https://theenterpriseworld.com/unnath-reddy-a-visionary-leader-reforming/",
  },
  {
    name: "ET Now",
    src: "/assets/press/et-now.png",
    href: "https://www.youtube.com/watch?v=Z1JVsH6AwDI",
  },
  {
    name: "ET Edge Insights",
    src: "/assets/press/et-insights.png",
    href: "https://etedge-insights.com/in-focus/trending/fracspace-launches-in-app-features-for-interiors-and-real-estate-enthusiasts-in-hyderabad-and-bangalore/",
  },
  {
    name: "Bizz Buzz",
    src: "/assets/press/bizz-buzz.png",
    href: "https://www.bizzbuzz.news/industry/fracspace-allows-fractional-ownership-of-properties-1212346",
  },
  {
    name: "Entrepreneurs Today",
    src: "/assets/press/entrepreneur.png",
    href: "https://entrepreneurstoday.in/unnath-reddys-fracspace-revolutionizing-real-estate-investment-and-empowering-dreams/",
  },
  {
    name: "Around Telugu",
    src: "/assets/press/around-telugu.png",
    href: "https://youtu.be/DMCjEC1BQQE",
  },
];

const STEPS = [
  { title: "Request the pack", text: "Pricing, the offer and the full ownership pack." },
  { title: "Private walkthrough", text: "Plans, legal structure and income model, one-on-one." },
  { title: "Own your frac", text: "Complete your frac and start earning 8% p.a. BROI." },
  {
    title: "Earn, stay, share",
    text: "Quarterly income, stays at the estate and your share of the upside.",
  },
];

const FAQS = [
  {
    q: "What exactly do I own?",
    a: "One of 30 equal economic interests (fracs) in Fracspace Estate, giving you a share of the income it earns and of the proceeds when the asset is sold.",
  },
  {
    q: "How much does a frac cost?",
    a: "Request the ownership pack and our team will share pricing, offer details and the payment plan with you.",
  },
  {
    q: "What is the 8% BROI?",
    a: "An 8% p.a. return on your investment during construction. It ends at completion.",
  },
  {
    q: "How is rental income paid?",
    a: "Each frac receives 1/30 of net distributable income. Payouts are proposed quarterly and depend on actual operating cash, after operating costs, disclosed fees, taxes and agreed reserves.",
  },
  {
    q: "How do I benefit from appreciation?",
    a: "You participate proportionately in net sale proceeds. Any gain is realised only on resale or asset sale.",
  },
  {
    q: "What are founding fracs?",
    a: "The first eight fully paid fracs within seven days of the offer opening receive BROI upfront and two bonus weekday nights. Dates to be announced; stay booking terms apply.",
  },
];

const FOUNDING_FRACS = 8;
const TOTAL_FRACS = 30;
const RING_DOTS = Array.from({ length: TOTAL_FRACS }, (_, i) => {
  const angle = (i / TOTAL_FRACS) * 2 * Math.PI;
  return {
    cx: (180 + 150 * Math.sin(angle)).toFixed(1),
    cy: (180 - 150 * Math.cos(angle)).toFixed(1),
    founding: i < FOUNDING_FRACS,
  };
});

const pad = (n: number) => String(n).padStart(2, "0");

const MOMENT_ICON_PROPS = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const MOMENTS = [
  {
    tag: "Escape",
    title: "Slow weekends",
    text: "Long breakfasts, lazy afternoons by the pool",
    icon: (
      <svg {...MOMENT_ICON_PROPS}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    ),
  },
  {
    tag: "Celebrate",
    title: "Private celebrations",
    text: "Birthdays and weddings for 50 to 100 guests",
    icon: (
      <svg {...MOMENT_ICON_PROPS}>
        <path d="M8 3h8l-.6 6.2A3.4 3.4 0 0 1 12 12.3a3.4 3.4 0 0 1-3.4-3.1L8 3z" />
        <path d="M12 12.3V20M8.5 20h7" />
      </svg>
    ),
  },
  {
    tag: "Relax",
    title: "Evenings with friends",
    text: "Music, the bar and conversations that run late",
    icon: (
      <svg {...MOMENT_ICON_PROPS}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
        <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14a5.5 5.5 0 0 1 3 5" />
      </svg>
    ),
  },
  {
    tag: "Gather",
    title: "Team offsites",
    text: "A private estate for your next leadership retreat",
    icon: (
      <svg {...MOMENT_ICON_PROPS}>
        <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
        <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="page">
      <Header />

      {/* HERO */}
      <section
        id="top"
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: 920,
          display: "flex",
          background: "#030814",
        }}
      >
        <img
          className="v7-kb"
          src="/assets/8cce6e4903177892179bf716cb5a0d7f.jpg"
          alt="Double-height living room of Fracspace Estate with mezzanine lounge, artist's impression"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "55% 45%",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(3,8,20,0.78) 0%, rgba(3,8,20,0.4) 32%, rgba(3,8,20,0) 55%)",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3,8,20,0.35) 0%, rgba(3,8,20,0) 18%, rgba(3,8,20,0) 80%, #030814 100%)",
          }}
        />
        <div
          id="enquire"
          className="v7-heroin"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 1360,
            margin: "0 auto",
            padding:
              "clamp(40px, 4vw, 60px) clamp(40px, 6vw, 88px) clamp(110px, 10vw, 150px)",
            display: "flex",
            flexWrap: "wrap",
            gap: 64,
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              flex: "1 1 600px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <span
              style={{
                fontFamily: "var(--mont)",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.55em",
                textTransform: "uppercase",
                color: "#EDE6DA",
              }}
            >
              Fracspace Estate
            </span>
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--serif)",
                fontWeight: 300,
                fontSize: "clamp(56px, 7.4vw, 118px)",
                lineHeight: 0.96,
                letterSpacing: "-0.015em",
                color: "#F4F1EA",
              }}
            >
              Co-own a
              <br />
              <em
                style={{
                  fontStyle: "italic",
                  fontWeight: 400,
                  paddingRight: "0.06em",
                  background:
                    "linear-gradient(100deg, #F4F1EA 0%, #C9D9FF 45%, #8FB2FF 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                private luxury estate
              </em>
              <br />
              in Hyderabad.
            </h1>
            <p
              style={{
                margin: 0,
                maxWidth: 470,
                fontSize: 17,
                fontWeight: 300,
                lineHeight: 1.85,
                color: "#C9D4E8",
              }}
            >
              A private mansion of grand lofts, long evenings and a pool under the stars,
              shared by just thirty owners.
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">
                  8<em style={{ fontStyle: "italic", fontSize: "0.7em", color: "#C9D9FF" }}>%</em>
                </span>
                <span className="hero-stat-label">BROI p.a.</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">30</span>
                <span className="hero-stat-label">Co-owners</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">
                  1<em style={{ fontStyle: "italic", fontSize: "0.8em", color: "#C9D9FF" }}>/</em>30
                </span>
                <span className="hero-stat-label">Net income</span>
              </div>
            </div>
          </div>
          <div style={{ flex: "0 1 400px", minWidth: 0 }}>
            <EnquiryForm />
          </div>
        </div>
        <a
          href="#why"
          aria-label="Scroll down"
          className="v7-corner"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 46,
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            fontFamily: "var(--mont)",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "rgba(237,230,218,0.8)",
          }}
        >
          Scroll
          <span
            className="v7-line"
            style={{
              display: "block",
              width: 1,
              height: 44,
              background: "linear-gradient(180deg, rgba(237,230,218,0.8), rgba(237,230,218,0))",
            }}
          />
        </a>
        <span
          className="v7-corner"
          style={{
            position: "absolute",
            right: 56,
            bottom: 50,
            fontFamily: "var(--mont)",
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(237,230,218,0.6)",
          }}
        >
          Artist&apos;s impression
        </span>
      </section>

      {/* MOMENTS */}
      <section
        aria-labelledby="moments-heading"
        style={{ padding: "clamp(56px, 7vw, 96px) 24px clamp(48px, 6vw, 80px)" }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <h2
            id="moments-heading"
            style={{
              margin: "0 0 clamp(32px, 4vw, 48px)",
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(34px, 4.2vw, 54px)",
              lineHeight: 1.1,
              color: "#E6ECF5",
            }}
          >
            Made for moments <em style={{ color: "#9DBBFF" }}>like these.</em>
          </h2>
          <ul className="moments-grid">
            {MOMENTS.map((m) => (
              <li key={m.tag} className="moment">
                <span className="moment-icon">{m.icon}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
                  <span className="eyebrow" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                    {m.tag}
                  </span>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--serif)",
                      fontWeight: 500,
                      fontSize: 24,
                      lineHeight: 1.15,
                      color: "#FFFFFF",
                    }}
                  >
                    {m.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#C9D4E8" }}>{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section
        id="why"
        style={{
          background:
            "radial-gradient(700px 500px at 0% 0%, rgba(43,95,217,0.3), transparent 60%), linear-gradient(180deg, #071330 0%, #040A17 100%)",
          color: "#E6ECF5",
          borderRadius: "48px 48px 0 0",
          borderTop: "1px solid rgba(157,187,255,0.2)",
          padding: "clamp(80px, 9vw, 128px) 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: 64,
            alignItems: "flex-start",
          }}
        >
          <div
            className="v4-sticky"
            style={{
              flex: "1 1 380px",
              minWidth: 0,
              position: "sticky",
              top: 110,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <span className="eyebrow">Why co-own</span>
            <h2 className="display" style={{ fontSize: "clamp(36px, 4.6vw, 62px)", lineHeight: 1.04 }}>
              <span className="w200">A home that</span>
              <br />
              <span className="w700">pays you back.</span>
            </h2>
            <p style={{ margin: 0, maxWidth: 400, fontSize: 16, lineHeight: 1.75, color: "#C9D4E8" }}>
              Enjoy it like it&apos;s yours. Earn from it like an investor. Exit like an owner.
            </p>
            <div
              className="zoom"
              style={{
                borderRadius: 24,
                overflow: "hidden",
                aspectRatio: "16 / 10",
                maxWidth: 440,
                background: "#DDE3EC",
              }}
            >
              <img
                src="/assets/43034613771f579b82e3bc30d2bb3a62.jpg"
                alt="Dining table set for a gathering"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
          <ol
            style={{
              flex: "1.2 1 480px",
              minWidth: 0,
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {WHY_POINTS.map((point, i) => (
              <li
                key={point.title}
                style={{
                  display: "flex",
                  gap: 28,
                  alignItems: "flex-start",
                  padding: "32px 0",
                  borderTop: "1px solid rgba(157,187,255,0.18)",
                  borderBottom:
                    i === WHY_POINTS.length - 1 ? "1px solid rgba(157,187,255,0.18)" : undefined,
                }}
              >
                <span
                  className="outline-num"
                  style={{
                    flex: "none",
                    width: 110,
                    fontSize: 72,
                    lineHeight: 0.9,
                    WebkitTextStroke: "1.5px #6F98FF",
                  }}
                >
                  {pad(i + 1)}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--mont)",
                      fontSize: 24,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    {point.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#C9D4E8" }}>
                    {point.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SPACES + NUMBERS: stacked full-screen panels with circular reveal */}
      <section id="spaces" aria-label="Inside the estate" style={{ position: "relative", background: "#040A17" }}>
        <div
          className="v6-panel"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            background:
              "radial-gradient(600px 600px at 50% 55%, rgba(76,125,255,0.35), transparent 65%), #040A17",
          }}
        >
          {[560, 820].map((size, i) => (
            <div
              key={size}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                top: "55%",
                width: size,
                height: size,
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                border: `1px solid rgba(157,187,255,${i === 0 ? 0.25 : 0.12})`,
              }}
            />
          ))}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              padding: "0 24px",
            }}
          >
            <span className="eyebrow" style={{ letterSpacing: "0.32em" }}>
              Inside the estate
            </span>
            <h2
              className="display"
              style={{ fontSize: "clamp(44px, 7vw, 108px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
            >
              <span className="w200">Six spaces.</span>
              <br />
              <span
                className="w700"
                style={{
                  background: "linear-gradient(90deg, #FFFFFF, #9DBBFF 50%, #4C7DFF)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                One way of living.
              </span>
            </h2>
            <p style={{ margin: 0, maxWidth: 460, fontSize: 16, lineHeight: 1.7, color: "#A9B8D2" }}>
              Keep scrolling. Each room opens up in full, one after another.
            </p>
            <span
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4C7DFF, #1E46B0)",
                color: "#FFFFFF",
                boxShadow: "0 0 0 10px rgba(76,125,255,0.15)",
              }}
            >
              <svg
                className="v6-bob"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>

        {SPACES.map((space, i) => {
          const num = pad(i + 1);
          return (
            <Fragment key={space.label}>
              <div className="v6-hold" aria-hidden="true" />
              <div className="v6-panel v6-reveal">
                <img className="v6-bg" src={space.img} alt={space.alt} />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, rgba(4,10,23,0.62) 0%, rgba(11,31,58,0.22) 40%, rgba(11,31,58,0) 70%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(4,10,23,0.25) 0%, rgba(4,10,23,0) 30%, rgba(4,10,23,0) 55%, rgba(4,10,23,0.7) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "clamp(20px, 4vw, 56px)",
                    top: "clamp(96px, 10vw, 120px)",
                    width: 150,
                    height: 150,
                  }}
                >
                  <svg className="v6-spin" viewBox="0 0 150 150" width="150" height="150">
                    <defs>
                      <path
                        id={`space-circle-${num}`}
                        d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"
                      />
                    </defs>
                    <text
                      fontFamily="Montserrat, sans-serif"
                      fontSize="11.5"
                      fontWeight="600"
                      letterSpacing="3.2"
                      fill="#DCE6FF"
                    >
                      <textPath href={`#space-circle-${num}`}>INSIDE THE ESTATE · FRACSPACE · </textPath>
                    </text>
                  </svg>
                  <span
                    style={{
                      position: "absolute",
                      inset: 34,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      background: "rgba(4,10,23,0.55)",
                      border: "1px solid rgba(157,187,255,0.4)",
                      fontFamily: "var(--mont)",
                      fontSize: 26,
                      fontWeight: 300,
                      color: "#FFFFFF",
                    }}
                  >
                    {num}
                  </span>
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: "0 24px clamp(48px, 6vw, 80px)",
                  }}
                >
                  <div
                    style={{
                      maxWidth: 1320,
                      margin: "0 auto",
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 22 }}>
                      <span
                        className="outline-num"
                        style={{
                          fontSize: "clamp(110px, 14vw, 210px)",
                          lineHeight: 0.78,
                          letterSpacing: "-0.05em",
                          WebkitTextStroke: "2px rgba(157,187,255,0.75)",
                        }}
                      >
                        {num}
                      </span>
                      <span
                        style={{
                          marginBottom: 8,
                          padding: "7px 16px",
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.1)",
                          border: "1px solid rgba(255,255,255,0.25)",
                          fontFamily: "var(--mont)",
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: "0.24em",
                          textTransform: "uppercase",
                          color: "#FFFFFF",
                        }}
                      >
                        {space.label}
                      </span>
                    </div>
                    <h3
                      className="display"
                      style={{
                        fontSize: "clamp(36px, 5.4vw, 80px)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.035em",
                      }}
                    >
                      <span className="w200">{space.light}</span>
                      <br />
                      <span className="w700">{space.bold}</span>
                    </h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {space.tags.map((tag) => (
                        <span key={tag} className="space-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <PillLink
                      href="#enquire"
                      style={{
                        alignSelf: "flex-start",
                        marginTop: 6,
                        boxShadow: "0 14px 34px rgba(0,0,0,0.35)",
                      }}
                    >
                      Get ownership pack
                    </PillLink>
                  </div>
                </div>
              </div>
            </Fragment>
          );
        })}

        <div className="v6-hold" aria-hidden="true" />
        <div
          id="numbers"
          className="v6-panel v6-reveal numbers-panel"
          style={{
            background:
              "radial-gradient(700px 500px at 20% 50%, rgba(76,125,255,0.35), transparent 60%), linear-gradient(135deg, #0B1F3A 0%, #13306B 60%, #1E46B0 100%)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 1240,
              margin: "0 auto",
              padding: "96px 24px 48px",
              display: "flex",
              flexWrap: "wrap",
              gap: 56,
              alignItems: "center",
            }}
          >
            <div
              style={{
                flex: "1 1 360px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              <svg
                viewBox="0 0 360 360"
                role="img"
                aria-label="Ring of 30 dots: 8 founding fracs highlighted, 22 standard fracs"
                style={{ width: "100%", maxWidth: 400, height: "auto" }}
              >
                <g className="v6-spin-slow" style={{ transformOrigin: "180px 180px" }}>
                  {RING_DOTS.map((dot, i) =>
                    dot.founding ? (
                      <circle key={i} cx={dot.cx} cy={dot.cy} r="11" fill="#4C7DFF" />
                    ) : (
                      <circle
                        key={i}
                        cx={dot.cx}
                        cy={dot.cy}
                        r="10"
                        fill="none"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="2"
                      />
                    ),
                  )}
                </g>
                <text
                  x="180"
                  y="186"
                  textAnchor="middle"
                  fontFamily="Montserrat, sans-serif"
                  fontSize="92"
                  fontWeight="200"
                  fill="#FFFFFF"
                >
                  30
                </text>
                <text
                  x="180"
                  y="222"
                  textAnchor="middle"
                  fontFamily="Montserrat, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  letterSpacing="3"
                  fill="#9DBBFF"
                >
                  CO-OWNERS
                </text>
              </svg>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 22,
                  fontSize: 14,
                  color: "#DCE6FF",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 14, height: 14, borderRadius: "50%", background: "#4C7DFF" }} />
                  8 founding fracs
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.6)",
                    }}
                  />
                  22 fracs
                </span>
              </div>
            </div>
            <div
              style={{
                flex: "1.2 1 460px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 26,
              }}
            >
              <span className="eyebrow" style={{ color: "#C9D9FF" }}>
                The numbers
              </span>
              <h2
                className="display"
                style={{ fontSize: "clamp(40px, 5.4vw, 80px)", lineHeight: 1.02, letterSpacing: "-0.035em" }}
              >
                <span className="w200">One estate.</span>
                <br />
                <span className="w700">Thirty owners.</span>
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: 16,
                }}
              >
                {[
                  {
                    value: (
                      <>
                        8<span style={{ fontWeight: 800, color: "#9DBBFF" }}>%</span>
                      </>
                    ),
                    title: "BROI until completion",
                    text: "Per annum, while the estate is being built.",
                  },
                  {
                    value: (
                      <>
                        1<span style={{ fontWeight: 800, color: "#9DBBFF" }}>/</span>30
                      </>
                    ),
                    title: "Of net income, per frac",
                    text: "Proposed quarterly payouts from operating cash.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    style={{
                      padding: 26,
                      borderRadius: 24,
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mont)",
                        fontSize: 60,
                        fontWeight: 200,
                        lineHeight: 1,
                        color: "#FFFFFF",
                      }}
                    >
                      {card.value}
                    </span>
                    <span
                      style={{ fontFamily: "var(--mont)", fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}
                    >
                      {card.title}
                    </span>
                    <span style={{ fontSize: 14, lineHeight: 1.6, color: "#DCE6FF" }}>{card.text}</span>
                  </div>
                ))}
              </div>
              <PillLink
                href="#enquire"
                style={{ alignSelf: "flex-start", marginTop: 6, boxShadow: "0 14px 34px rgba(0,0,0,0.35)" }}
              >
                Get ownership pack
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* RECOGNITION */}
      <section
        aria-label="Recognition and press"
        style={{ background: "#050B18", padding: "clamp(72px, 8vw, 104px) 24px" }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 40 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div
              style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}
            >
              <span className="eyebrow">The team behind the estate</span>
              <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.08 }}>
                <span className="w200">Brought to you by</span> <span className="w700">Fracspace.</span>
              </h2>
              <p style={{ margin: 0, maxWidth: 560, fontSize: 16, lineHeight: 1.7, color: "#C9D4E8" }}>
                Fracspace Estate is developed and managed by Fracspace, the fractional ownership
                company recognised by Forbes India and featured across leading publications.
              </p>
            </div>
            <a
              href="https://images.news18.com/ms/prod/forbesindia/Fracspace_01a7eb15b7.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Forbes India DGEMS 2024: Fracspace recognised among the fastest 200 companies (opens the PDF in a new tab)"
              className="forbes-card"
              style={{
                flex: "0 1 420px",
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "18px 22px",
                borderRadius: 20,
                background: "#FFFFFF",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  flex: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 96,
                  height: 72,
                  borderRadius: 12,
                  background: "#F1F5FD",
                  color: "#0B1F3A",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mont)",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    color: "#2B5FD9",
                  }}
                >
                  DGEMS 2024
                </span>
                <span style={{ fontFamily: "var(--mont)", fontSize: 30, fontWeight: 800, lineHeight: 1 }}>
                  200
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontFamily: "var(--mont)",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#2B5FD9",
                  }}
                >
                  Forbes India · DGEMS 2024
                </span>
                <span
                  style={{
                    fontFamily: "var(--mont)",
                    fontSize: 16,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: "#0B1F3A",
                  }}
                >
                  Recognised among the fastest 200 companies
                </span>
              </div>
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="eyebrow" style={{ color: "#8D9BB5" }}>
              As featured in
            </span>
            <ul className="press-grid">
              {PRESS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-card"
                    aria-label={`Read about Fracspace in ${item.name} (opens in a new tab)`}
                  >
                    <img src={item.src} alt={item.name} loading="lazy" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how"
        style={{
          background: "radial-gradient(700px 500px at 100% 50%, rgba(76,125,255,0.22), transparent 60%), #040A17",
          color: "#E6ECF5",
          padding: "clamp(80px, 9vw, 128px) 24px",
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 64 }}>
          <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            <span className="eyebrow">How it works</span>
            <h2 className="display" style={{ fontSize: "clamp(36px, 4.6vw, 62px)", lineHeight: 1.04 }}>
              <span className="w200">From enquiry</span>
              <br />
              <span className="w700">to owner.</span>
            </h2>
            <PillLink
              href="#enquire"
              style={{
                alignSelf: "flex-start",
                minHeight: 50,
                padding: "0 8px 0 22px",
                fontFamily: "var(--sans)",
                fontWeight: 600,
              }}
            >
              Start step one
            </PillLink>
          </div>
          <ol
            style={{
              flex: "1.6 1 520px",
              minWidth: 0,
              position: "relative",
              listStyle: "none",
              margin: 0,
              padding: "0 0 0 44px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 13,
                top: 24,
                bottom: 24,
                width: 2,
                background: "linear-gradient(180deg, #4C7DFF, rgba(157,187,255,0.15))",
              }}
            />
            {STEPS.map((step, i) => {
              const last = i === STEPS.length - 1;
              return (
                <li
                  key={step.title}
                  style={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                    padding: "26px 28px",
                    borderRadius: 22,
                    ...(last
                      ? {
                          background: "linear-gradient(135deg, #1E46B0, #0B1F3A)",
                          color: "#FFFFFF",
                          boxShadow: "0 20px 50px rgba(30,70,176,0.3)",
                        }
                      : {
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(157,187,255,0.16)",
                        }),
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: -38,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: last ? "#4C7DFF" : "#2B5FD9",
                      boxShadow: "0 0 0 6px #040A17",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: "var(--mont)",
                        fontSize: 20,
                        fontWeight: 700,
                        color: "#FFFFFF",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 15,
                        lineHeight: 1.6,
                        color: last ? "#DCE6FF" : "#C9D4E8",
                      }}
                    >
                      {step.text}
                    </p>
                  </div>
                  <span
                    className="outline-num"
                    style={{
                      fontSize: 52,
                      lineHeight: 1,
                      WebkitTextStroke: `1.5px rgba(157,187,255,${last ? 0.6 : 0.4})`,
                    }}
                  >
                    {pad(i + 1)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* FOUNDING: ticket */}
      <section id="founding" style={{ background: "#040A17", padding: "0 24px clamp(80px, 9vw, 128px)" }}>
        <div
          style={{
            position: "relative",
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            borderRadius: 32,
            overflow: "hidden",
            background: "linear-gradient(135deg, #1E46B0 0%, #13306B 55%, #0B1F3A 100%)",
            color: "#FFFFFF",
            boxShadow: "0 0 0 1px rgba(157,187,255,0.25), 0 40px 120px rgba(43,95,217,0.35)",
          }}
        >
          <div
            style={{
              flex: "1 1 380px",
              minWidth: 0,
              padding: "clamp(32px, 5vw, 56px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.35)",
                fontFamily: "var(--mont)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
              }}
            >
              Admit eight · Founding offer
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
              <span
                className="outline-num"
                style={{
                  fontSize: "clamp(130px, 14vw, 200px)",
                  fontWeight: 900,
                  lineHeight: 0.8,
                  letterSpacing: "-0.04em",
                  WebkitTextStroke: "2px #9DBBFF",
                }}
              >
                08
              </span>
              <h2
                style={{
                  margin: "0 0 8px",
                  fontFamily: "var(--mont)",
                  fontSize: "clamp(28px, 3vw, 40px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              >
                <span className="w200">Founding</span>
                <br />
                <span className="w700">fracs</span>
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: 15, color: "#DCE6FF" }}>
              Be early. Be rewarded. Reserved for the first eight co-owners.
            </p>
          </div>
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              width: 0,
              borderLeft: "2px dashed rgba(255,255,255,0.3)",
              margin: "28px 0",
            }}
          >
            {(["top", "bottom"] as const).map((edge) => (
              <span
                key={edge}
                className="v4-notch"
                style={{
                  position: "absolute",
                  left: -21,
                  [edge]: -48,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#040A17",
                }}
              />
            ))}
          </div>
          <div
            style={{
              flex: "1.2 1 420px",
              minWidth: 0,
              padding: "clamp(32px, 5vw, 56px)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              justifyContent: "center",
            }}
          >
            {[
              {
                title: "BROI paid upfront",
                text: "Your pre-completion BROI, paid upfront on a fully paid frac.",
                icon: (
                  <>
                    <rect x="3" y="6" width="18" height="13" rx="2" />
                    <path d="M3 10h18M7 15h4" />
                  </>
                ),
              },
              {
                title: "Two bonus weekday nights",
                text: "For the first eight fully paid fracs within seven days of opening.",
                icon: <path d="M20 15A8 8 0 1 1 9 4a6.5 6.5 0 0 0 11 11z" />,
              },
            ].map((perk) => (
              <div key={perk.title} style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <span
                  style={{
                    flex: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "#FFFFFF",
                    color: "#2B5FD9",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {perk.icon}
                  </svg>
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <h3 style={{ margin: 0, fontFamily: "var(--mont)", fontSize: 19, fontWeight: 700 }}>
                    {perk.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#DCE6FF" }}>{perk.text}</p>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, paddingTop: 8 }}>
              <PillLink href="#enquire">Claim a founding frac</PillLink>
              <span style={{ fontSize: 12, color: "#C9D6F5" }}>Proposed offer. Dates to be announced.</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faqs"
        style={{
          background: "radial-gradient(600px 400px at 0% 100%, rgba(43,95,217,0.25), transparent 60%), #040A17",
          color: "#E6ECF5",
          padding: "clamp(80px, 9vw, 120px) 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: 56,
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="eyebrow">FAQs</span>
            <h2 className="display" style={{ fontSize: "clamp(36px, 4.6vw, 62px)", lineHeight: 1.04 }}>
              <span className="w200">Frequently asked</span>
              <br />
              <span className="w700">questions</span>
            </h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#C9D4E8" }}>
              Still curious? Call us on{" "}
              <a href={PHONE_HREF} style={{ color: "#9DBBFF", fontWeight: 600 }}>
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
          <div
            style={{
              flex: "2 1 560px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              borderTop: "1px solid rgba(157,187,255,0.18)",
            }}
          >
            {FAQS.map((faq, i) => (
              <details key={faq.q} style={{ borderBottom: "1px solid rgba(157,187,255,0.18)" }}>
                <summary
                  style={{ display: "flex", alignItems: "center", gap: 20, minHeight: 44, padding: "22px 0" }}
                >
                  <span
                    style={{
                      flex: "none",
                      width: 32,
                      fontFamily: "var(--mont)",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#9DBBFF",
                    }}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    style={{
                      flex: "1 1 auto",
                      fontFamily: "var(--mont)",
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#FFFFFF",
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "1px solid rgba(157,187,255,0.35)",
                      flex: "none",
                    }}
                  >
                    <svg className="faq-plus" width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 4v12M4 10h12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p
                  style={{
                    margin: 0,
                    padding: "0 56px 24px 52px",
                    fontSize: 15,
                    lineHeight: 1.75,
                    color: "#C9D4E8",
                  }}
                >
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ position: "relative", overflow: "hidden", background: "#050B18" }}>
        <img
          src="/assets/ea4f9a6c31efc2cef0e54eab1f670532.jpg"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(5,11,24,0.5) 0%, rgba(5,11,24,0.88) 70%, #0B1F3A 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: 1240,
            margin: "0 auto",
            padding: "clamp(110px, 14vw, 200px) 24px clamp(72px, 9vw, 112px)",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          <h2
            className="display"
            style={{ fontSize: "clamp(44px, 8vw, 120px)", lineHeight: 0.95, letterSpacing: "-0.04em" }}
          >
            <span style={{ display: "block", fontWeight: 200 }}>Your invitation</span>
            <span
              style={{
                display: "block",
                fontWeight: 800,
                color: "transparent",
                WebkitTextStroke: "2px #FFFFFF",
              }}
            >
              to co-own.
            </span>
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 28,
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: 520,
                fontSize: 18,
                fontWeight: 300,
                lineHeight: 1.7,
                color: "#DCE4F2",
              }}
            >
              30 fracs. 8 founding spots. One extraordinary address in South Hyderabad.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <PillLink href="#enquire" style={{ minHeight: 56, padding: "0 8px 0 26px", fontSize: 16 }}>
                Get the ownership pack
              </PillLink>
              <a
                href={PHONE_HREF}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 56,
                  padding: "0 26px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.35)",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontSize: 16,
                }}
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0B1F3A", color: "#B8C6DE", padding: "clamp(56px, 6vw, 80px) 24px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "40px 48px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <img
                src="/assets/0233a7a620f91aecf3fbd1133ddc9a83.png"
                alt="Fracspace"
                style={{ height: 40, width: "auto", alignSelf: "flex-start", display: "block" }}
              />
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#B8C6DE" }}>
                Fracspace offers innovative fractional investment opportunities, allowing you to own a
                share of luxury properties and unique real estate projects.
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                <a href="https://www.instagram.com/fracspace/" target="_blank" rel="noopener noreferrer" aria-label="Fracspace on Instagram" className="social-btn">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/p/Fracspace-100085853381915/?_rdr" target="_blank" rel="noopener noreferrer" aria-label="Fracspace on Facebook" className="social-btn">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M13.5 21v-7.5H16M13.5 13.5V10a1.5 1.5 0 0 1 1.5-1.5h1.5M10.5 13.5h3" />
                  </svg>
                </a>
                <a href="https://api.whatsapp.com/send/?phone=919880626111&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="Fracspace on WhatsApp" className="social-btn">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
                    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@FracspaceLimited" target="_blank" rel="noopener noreferrer" aria-label="Fracspace on YouTube" className="social-btn">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                    <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>
            <nav aria-label="Quick links" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <h2 className="footer-heading">Quick links</h2>
              <a href="#why" className="footer-link">Why own</a>
              <a href="#spaces" className="footer-link">The estate</a>
              <a href="#numbers" className="footer-link">Numbers</a>
              <a href="#how" className="footer-link">How it works</a>
              <a href="#founding" className="footer-link">Founding offer</a>
              <a href="#faqs" className="footer-link">FAQs</a>
              <a href="#enquire" className="footer-link" style={{ fontWeight: 500, color: "#9DBBFF" }}>
                Get ownership pack ↗
              </a>
            </nav>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <h2 className="footer-heading">Contact</h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#B8C6DE" }}>
                4th Floor, Dreamscape Hotel, MLA Colony, NBT Nagar, Road No. 12, Banjara Hills,
                Hyderabad, Telangana, 500034
              </p>
              <a href="mailto:support@fracspace.com" className="footer-link">support@fracspace.com</a>
              <a href={PHONE_HREF} className="footer-link">{PHONE_DISPLAY}</a>
              <a href="tel:+919154867608" className="footer-link">+91 91548 67608</a>
            </div>
            <nav aria-label="Legal" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <h2 className="footer-heading">Legal</h2>
              <a href="https://www.fracspace.com/termsofuse/" target="_blank" rel="noopener noreferrer" className="footer-link">Terms of service</a>
              <a href="https://www.fracspace.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="footer-link">Privacy policy</a>
              <a href="https://www.fracspace.com/refundpolicy/" target="_blank" rel="noopener noreferrer" className="footer-link">Refund policy</a>
            </nav>
          </div>
          <div style={{ paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.12)", textAlign: "center" }}>
            <span style={{ fontSize: 13, color: "#8D9BB5" }}>© 2026 Fracspace. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
