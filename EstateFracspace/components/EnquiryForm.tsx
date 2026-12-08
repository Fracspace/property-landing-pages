"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight } from "./icons";

const TIMELINE_OPTIONS = [
  { value: "1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "In 1–3 months" },
  { value: "3-6-months", label: "In 3–6 months" },
];

const API_BASE =
  process.env.NEXT_PUBLIC_FRACSPACE_API_BASE ?? "https://apitest.fracspace.com";
const API_KEY = process.env.NEXT_PUBLIC_FRACSPACE_API_KEY ?? "Fracspace@2024";
const ENQUIRY_SOURCE = "hyderabad-estate-landing-page";
const INTERESTED_PROPERTY = "Hyderabad Estate";
const RESEND_SECONDS = 30;

type Step = "details" | "otp" | "done";

type Fields = {
  name: string;
  email: string;
  phone: string;
  city: string;
  when: string;
};

const EMPTY_FIELDS: Fields = { name: "", email: "", phone: "", city: "", when: "" };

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

function validate(f: Fields): string {
  if (!f.name.trim()) return "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    return "Please enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(f.phone)) return "Please enter a valid 10-digit mobile number.";
  if (!f.city.trim()) return "Please tell us your city.";
  if (!f.when) return "Please choose when you plan to invest.";
  return "";
}

export default function EnquiryForm() {
  const [step, setStep] = useState<Step>("details");
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const phoneE164 = `+91${fields.phone}`;

  const setField =
    (key: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value =
        key === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      setError("");
    };

  const sendOtp = async () => {
    await postJson("/api/users/sendOTPForMobileVerification", {
      phoneNumber: phoneE164,
      smsCountry: true,
    });
    setCooldown(RESEND_SECONDS);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    const err = validate(fields);
    if (err) {
      setError(err);
      return;
    }
    setLoading(true);
    try {
      await sendOtp();
      setOtp("");
      setOtpError("");
      setStep("otp");
    } catch (ex) {
      setError((ex as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (loading) return;
    if (!/^\d{4,8}$/.test(otp)) {
      setOtpError("Enter the code we sent you.");
      return;
    }
    setLoading(true);
    setOtpError("");
    try {
      await postJson("/api/users/verifyOTPForMobileVerification", {
        phoneNumber: phoneE164,
        otp,
        smsCountry: true,
      });
    } catch (ex) {
      setOtpError((ex as Error).message || "Invalid code. Please try again.");
      setLoading(false);
      return;
    }
    const email = fields.email.trim();
    const city = fields.city.trim();
    const timeline = TIMELINE_OPTIONS.find((o) => o.value === fields.when)?.label ?? "";
    try {
      await postJson("/api/v1/webApi/propertyEnquiry", {
        name: fields.name.trim(),
        phone: phoneE164,
        ...(email && { email }),
        ...(city && { city }),
        ...(timeline && { timeline }),
        interestedProperty: INTERESTED_PROPERTY,
        source: ENQUIRY_SOURCE,
      });
      setCooldown(0);
      setStep("done");
    } catch (ex) {
      setOtpError((ex as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || loading) return;
    setLoading(true);
    setOtpError("");
    try {
      await sendOtp();
      setOtp("");
    } catch (ex) {
      setOtpError((ex as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const changeNumber = () => {
    setStep("details");
    setOtp("");
    setOtpError("");
    setCooldown(0);
  };

  const reset = () => {
    setFields(EMPTY_FIELDS);
    setOtp("");
    setError("");
    setOtpError("");
    setCooldown(0);
    setStep("details");
  };

  const firstName = fields.name.trim().split(/\s+/)[0] || "there";

  return (
    <div
      className="v6-glass"
      style={{
        background: "rgba(3,8,20,0.16)",
        backdropFilter: "blur(8px) saturate(120%)",
        WebkitBackdropFilter: "blur(8px) saturate(120%)",
        border: 0,
        color: "#E6ECF5",
        borderRadius: 4,
        padding: "38px 34px",
        boxShadow: "0 50px 100px rgba(0,0,0,0.5)",
      }}
    >
      {step === "details" && (
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{ display: "flex", flexDirection: "column", gap: 22 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="form-kicker">Private invitation</span>
            <h2 className="form-title">
              Request the <strong>ownership pack</strong>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="enq-name" className="form-label">
              Full name
            </label>
            <input
              id="enq-name"
              className="form-input"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ravi Kumar"
              value={fields.name}
              onChange={setField("name")}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="enq-email" className="form-label">
              Email
            </label>
            <input
              id="enq-email"
              className="form-input"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={fields.email}
              onChange={setField("email")}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="enq-phone" className="form-label">
              Mobile number (WhatsApp)
            </label>
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid rgba(237,230,218,0.35)",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px 0 2px",
                  color: "#C9D4E8",
                  fontSize: 15,
                }}
              >
                +91
              </span>
              <input
                id="enq-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10-digit number"
                value={fields.phone}
                onChange={setField("phone")}
                style={{
                  flex: "1 1 auto",
                  minWidth: 0,
                  height: 44,
                  padding: "0 12px",
                  border: 0,
                  fontSize: 15,
                  color: "#FFFFFF",
                  background: "transparent",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 150px", display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="enq-city" className="form-label">
                Your city
              </label>
              <input
                id="enq-city"
                className="form-input"
                type="text"
                autoComplete="address-level2"
                placeholder="e.g. Hyderabad"
                value={fields.city}
                onChange={setField("city")}
              />
            </div>
            <div style={{ flex: "1 1 150px", display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="enq-when" className="form-label">
                Planning to invest
              </label>
              <select
                id="enq-when"
                className="form-input"
                value={fields.when}
                onChange={setField("when")}
                style={{ padding: "0 10px" }}
              >
                <option value="">Select</option>
                {TIMELINE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="form-submit"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 8px 0 24px",
              boxShadow: "0 14px 30px rgba(43,95,217,0.35)",
            }}
          >
            {loading ? "Sending code…" : "Get the ownership pack"}
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "#0B1F3A",
                color: "#F4F1EA",
              }}
            >
              <ArrowRight />
            </span>
          </button>
          <p style={{ margin: 0, textAlign: "center", fontSize: 12, color: "#A9B8D2" }}>
            We&apos;ll verify your number with a one-time code.
          </p>
        </form>
      )}

      {step === "otp" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="form-kicker">One last step</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <h2 className="form-title">
              Verify your <strong>number</strong>
            </h2>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#C9D4E8" }}>
              We&apos;ve sent a verification code to{" "}
              <strong style={{ color: "#FFFFFF" }}>+91 {fields.phone}</strong>.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="enq-otp" className="form-label">
              Enter OTP
            </label>
            <input
              id="enq-otp"
              className="form-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              placeholder="• • • • • •"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 8));
                setOtpError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleVerify();
              }}
              style={{
                height: 58,
                padding: "0 16px",
                fontFamily: "var(--mont)",
                fontSize: 24,
                letterSpacing: "0.45em",
                textAlign: "center",
              }}
            />
            {otpError && (
              <span role="alert" className="form-error">
                {otpError}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleVerify}
            disabled={loading}
            aria-busy={loading}
            className="form-submit"
          >
            {loading ? "Verifying…" : "Verify & get the pack"}
          </button>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={changeNumber}
              disabled={loading}
              style={{
                minHeight: 44,
                padding: 0,
                border: 0,
                background: "transparent",
                color: "#9DBBFF",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Change number
            </button>
            <button
              type="button"
              onClick={handleResend}
              disabled={cooldown > 0 || loading}
              style={{
                minHeight: 44,
                padding: 0,
                border: 0,
                background: "transparent",
                color: "#FFFFFF",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
            </button>
          </div>
        </div>
      )}

      {step === "done" && (
        <div
          role="status"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 16,
            padding: "12px 0",
          }}
        >
          <span className="form-kicker" style={{ color: "#7EE2A1" }}>
            Confirmed
          </span>
          <h2 className="form-title">
            Welcome, <strong>{firstName}</strong>.
          </h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#C9D4E8" }}>
            Our team will call you within 24 hours to share the ownership pack and set up
            your private walkthrough.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 44,
              padding: "0 18px",
              borderRadius: 999,
              border: "1px solid rgba(237,230,218,0.4)",
              background: "transparent",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Send another enquiry
          </button>
        </div>
      )}
    </div>
  );
}
