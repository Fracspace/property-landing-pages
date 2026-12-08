"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const TIMELINE_OPTIONS = [
  { value: "immediately", label: "Immediately", required: true },
  { value: "1-month", label: "Within 1 month", required: false },
  { value: "1-3-months", label: "1–3 months", required: false },
  { value: "3-6-months", label: "3–6 months", required: false },
  { value: "exploring", label: "Just exploring", required: false },
];

const API_BASE =
  process.env.NEXT_PUBLIC_FRACSPACE_API_BASE ?? "https://apitest.fracspace.com";
const API_KEY = process.env.NEXT_PUBLIC_FRACSPACE_API_KEY ?? "Fracspace@2024";
const ENQUIRY_SOURCE = "manipal-river-club-landing";
const INTERESTED_PROPERTY = "Manipal River Club";
const RESEND_SECONDS = 30;

type Step = "details" | "otp" | "done";

const linkButtonStyle = {
  padding: 0,
  border: 0,
  background: "none",
  color: "#E2C994",
  font: "inherit",
  fontWeight: 700,
  textDecoration: "underline",
  textUnderlineOffset: 3,
  cursor: "pointer",
} as const;

type Enquiry = {
  name: string;
  phone: string;
  email: string;
  city: string;
  timeline: string;
};

async function postJson(path: string, body: unknown) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.success === false || data?.verified === false) {
    throw new Error(data?.message || "Something went wrong. Please try again.");
  }
  return data;
}

/** The +91 prefix is fixed in the UI; the user types only the 10-digit mobile number. */
function normalisePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

export default function EnquiryForm() {
  const [step, setStep] = useState<Step>("details");
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const sendOtp = async (phoneNumber: string) => {
    await postJson("/api/users/sendOTPForMobileVerification", {
      phoneNumber,
      smsCountry: true,
    });
    setCooldown(RESEND_SECONDS);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || step === "done") return;
    setError(null);

    if (step === "details") {
      const fd = new FormData(e.currentTarget);
      const phone = normalisePhone(String(fd.get("phone") ?? ""));
      if (!phone) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }
      const timelineValue = String(fd.get("timeline") ?? "");
      const details: Enquiry = {
        name: String(fd.get("name") ?? "").trim(),
        phone,
        email: String(fd.get("email") ?? "").trim(),
        city: String(fd.get("city") ?? "").trim(),
        timeline:
          TIMELINE_OPTIONS.find((o) => o.value === timelineValue)?.label ?? "",
      };
      setLoading(true);
      try {
        await sendOtp(phone);
        setEnquiry(details);
        setOtp("");
        setStep("otp");
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
      return;
    }

    // step === "otp"
    if (!enquiry) return;
    if (!/^\d{4,8}$/.test(otp)) {
      setError("Please enter the OTP sent to your phone.");
      return;
    }
    setLoading(true);
    try {
      await postJson("/api/users/verifyOTPForMobileVerification", {
        phoneNumber: enquiry.phone,
        otp,
        smsCountry: true,
      });
    } catch (err) {
      setError((err as Error).message || "Invalid OTP. Please try again.");
      setLoading(false);
      return;
    }
    try {
      await postJson("/api/v1/webApi/propertyEnquiry", {
        name: enquiry.name,
        phone: enquiry.phone,
        ...(enquiry.email && { email: enquiry.email }),
        ...(enquiry.city && { city: enquiry.city }),
        ...(enquiry.timeline && { timeline: enquiry.timeline }),
        interestedProperty: INTERESTED_PROPERTY,
        source: ENQUIRY_SOURCE,
      });
      setStep("done");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!enquiry || cooldown > 0 || loading) return;
    setError(null);
    setLoading(true);
    try {
      await sendOtp(enquiry.phone);
      setOtp("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditDetails = () => {
    setStep("details");
    setOtp("");
    setError(null);
  };

  const handleNewEnquiry = () => {
    formRef.current?.reset();
    setEnquiry(null);
    setStep("details");
    setOtp("");
    setError(null);
    setCooldown(0);
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus(),
    );
  };

  const submitLabel =
    step === "done"
      ? "Thank you — we’ll call you shortly"
      : loading
        ? step === "details"
          ? "Sending OTP…"
          : "Verifying…"
        : step === "details"
          ? "Request a Callback"
          : "Verify & Submit";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="glass"
      aria-label="Enquiry form"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 470,
        boxSizing: "border-box",
        padding: "34px 32px 30px",
        borderRadius: 30,
        background:
          "linear-gradient(160deg, rgba(255,255,255,.18) 0%, rgba(12,26,22,.5) 45%, rgba(12,26,22,.62) 100%)",
        backdropFilter: "blur(24px) saturate(160%)",
        WebkitBackdropFilter: "blur(24px) saturate(160%)",
        border: "1px solid rgba(255,255,255,.24)",
        color: "#F4EFE6",
        boxShadow:
          "0 50px 100px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.3)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 32,
          right: 32,
          top: 0,
          height: 2,
          borderRadius: 2,
          background:
            "linear-gradient(90deg, rgba(226,201,148,0), #E2C994, rgba(226,201,148,0))",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            style={{
              fontSize: 11,
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "#E2C994",
              fontWeight: 700,
            }}
          >
            Private enquiry
          </span>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 500,
              fontSize: 36,
              lineHeight: 1,
            }}
          >
            Register your <em style={{ color: "#E2C994" }}>interest.</em>
          </h2>
        </div>
        <div
          aria-hidden="true"
          style={{ position: "relative", flex: "none", width: 68, height: 68 }}
        >
          <svg width="68" height="68" viewBox="0 0 68 68">
            <circle
              cx="34"
              cy="34"
              r="29"
              stroke="rgba(255,255,255,.18)"
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx="34"
              cy="34"
              r="29"
              stroke="#E2C994"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="36.4 182.2"
              transform="rotate(-90 34 34)"
            />
          </svg>
          <span
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: 24,
                fontWeight: 600,
                fontVariantNumeric: "lining-nums",
              }}
            >
              5
            </span>
            <span
              style={{
                fontSize: 8,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "rgba(244,239,230,.8)",
              }}
            >
              left
            </span>
          </span>
        </div>
      </div>

      <p
        style={{
          margin: "0 0 4px",
          fontSize: 14,
          lineHeight: 1.6,
          color: "rgba(244,239,230,.85)",
        }}
      >
        Share your details and an investment advisor will call you back with the
        full brief.
      </p>

      <div
        style={{ display: step === "details" ? "contents" : "none" }}
        aria-hidden={step !== "details"}
      >
      <label className="field">
        <span className="field-label">Full name</span>
        <span className="field-box">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E2C994"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
          </svg>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
          />
        </span>
      </label>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label className="field" style={{ flex: "1 1 180px" }}>
          <span className="field-label">Email</span>
          <span className="field-box">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E2C994"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="you@email.com"
            />
          </span>
        </label>
        <label className="field" style={{ flex: "1 1 160px" }}>
          <span className="field-label">Phone</span>
          <span className="field-box">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E2C994"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
            </svg>
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                paddingRight: 10,
                borderRight: "1px solid rgba(255,255,255,.26)",
                font: "600 15px var(--font-manrope), sans-serif",
                color: "#E2C994",
              }}
            >
              +91
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel-national"
              inputMode="numeric"
              maxLength={10}
              pattern="[6-9][0-9]{9}"
              title="Enter your 10-digit mobile number"
              aria-label="Phone number (India, +91)"
              required
              placeholder="98765 43210"
              onChange={(e) => {
                e.currentTarget.value = e.currentTarget.value
                  .replace(/\D/g, "")
                  .slice(0, 10);
              }}
            />
          </span>
        </label>
      </div>

      <label className="field">
        <span className="field-label">Your city</span>
        <span className="field-box">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E2C994"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <input
            type="text"
            name="city"
            autoComplete="address-level2"
            required
            placeholder="e.g. Bengaluru"
          />
        </span>
      </label>

      <fieldset
        style={{
          margin: 0,
          padding: 0,
          border: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <legend
          className="field-label"
          style={{ padding: 0, marginBottom: 10 }}
        >
          When are you planning to invest?
        </legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {TIMELINE_OPTIONS.map((opt) => (
            <label key={opt.value} className="chip">
              <input
                type="radio"
                name="timeline"
                value={opt.value}
                required={opt.required}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      </div>

      {step !== "details" && enquiry && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              lineHeight: 1.6,
              color: "rgba(244,239,230,.85)",
            }}
          >
            {step === "done" ? (
              <>Your number {enquiry.phone} is verified and your enquiry has been received.</>
            ) : (
              <>
                We’ve sent a verification code to{" "}
                <strong style={{ color: "#E2C994" }}>{enquiry.phone}</strong>.{" "}
                <button
                  type="button"
                  onClick={handleEditDetails}
                  disabled={loading}
                  style={linkButtonStyle}
                >
                  Edit details
                </button>
              </>
            )}
          </p>
          {step === "done" && (
            <div
              role="status"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "14px 16px",
                borderRadius: 14,
                border: "1px solid rgba(226,201,148,.4)",
                background: "rgba(226,201,148,.1)",
              }}
            >
              <span style={{ fontSize: 14, color: "#F4EFE6" }}>
                Would you like to submit another enquiry?
              </span>
              <button
                type="button"
                onClick={handleNewEnquiry}
                style={{
                  minHeight: 38,
                  padding: "0 18px",
                  borderRadius: 999,
                  border: "1px solid #E2C994",
                  background: "transparent",
                  color: "#E2C994",
                  font: "700 13px var(--font-manrope), sans-serif",
                  cursor: "pointer",
                }}
              >
                Yes, submit another
              </button>
            </div>
          )}
          {step === "otp" && (
            <>
              <label className="field">
                <span className="field-label">Enter OTP</span>
                <span className="field-box">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E2C994"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 018 0v4" />
                  </svg>
                  <input
                    type="text"
                    name="otp"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={8}
                    autoFocus
                    placeholder="6-digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    style={{ letterSpacing: ".3em" }}
                  />
                </span>
              </label>
              <div style={{ fontSize: 13, color: "rgba(244,239,230,.75)" }}>
                Didn’t get it?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={cooldown > 0 || loading}
                  style={{
                    ...linkButtonStyle,
                    opacity: cooldown > 0 || loading ? 0.5 : 1,
                    cursor: cooldown > 0 || loading ? "default" : "pointer",
                  }}
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {error && (
        <p
          role="alert"
          style={{
            margin: 0,
            padding: "10px 14px",
            borderRadius: 12,
            fontSize: 13,
            lineHeight: 1.5,
            background: "rgba(220,80,70,.18)",
            border: "1px solid rgba(240,120,110,.45)",
            color: "#FFD9D4",
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || step === "done"}
        aria-busy={loading}
        style={{
          opacity: loading ? 0.75 : 1,
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          minHeight: 58,
          padding: "0 8px 0 26px",
          border: 0,
          borderRadius: 999,
          background: "#C9A86A",
          color: "#0F1E1A",
          font: "700 15px var(--font-manrope), sans-serif",
          cursor: "pointer",
          boxShadow: "0 14px 30px rgba(201,168,106,.3)",
        }}
      >
        {submitLabel}
        <span
          style={{
            width: 44,
            height: 44,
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
      </button>

      <p
        style={{
          margin: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 12,
          lineHeight: 1.5,
          color: "rgba(244,239,230,.75)",
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{ flex: "none" }}
        >
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 018 0v4" />
        </svg>
        We’ll only use your details to contact you about this project.
      </p>
    </form>
  );
}
