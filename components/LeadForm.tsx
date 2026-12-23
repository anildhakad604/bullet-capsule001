"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LEAD_FORM_ID } from "@/lib/offer";

const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const INDIAN_PINCODE = /^[1-9]\d{5}$/;

/** Reads ad-tracking values (click_id / utm_source) from the landing URL. */
function getTrackingValue(name: string): string {
  return new URLSearchParams(window.location.search).get(name) ?? "";
}

/** "अभी बुलेट कैप्सूल ऑर्डर करें" order form: name, phone, city, pincode -> /api/submit-lead -> /thank-you. */
export default function LeadForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
    const city = String(data.get("city") ?? "").trim();
    const pincode = String(data.get("pincode") ?? "").replace(/\D/g, "");

    if (!name || !phone || !city || !pincode) {
      setError("Please fill in all fields.");
      return;
    }
    if (!INDIAN_MOBILE.test(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!INDIAN_PINCODE.test(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          city,
          pincode,
          sub1: getTrackingValue("click_id") || getTrackingValue("sub1"),
          sub2: getTrackingValue("utm_source") || getTrackingValue("sub2") || "Website",
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (result?.success === true) {
        form.reset();
        router.push("/thank-you");
        return;
      }
      setError(result?.message || "Unable to submit your details. Please try again.");
    } catch {
      setError("Unable to submit right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="lead-section">
      <div className="lead-inner">
        <div className="lead-card">
          <h2>अभी बुलेट कैप्सूल ऑर्डर करें</h2>
          <p className="lead-subtitle">अपनी जानकारी भरें और हमारी टीम आपसे संपर्क करेगी।</p>
          <form id={LEAD_FORM_ID} className="lead-form" onSubmit={handleSubmit} noValidate>
            <div className="lead-grid">
              <div>
                <label className="lead-label" htmlFor="nf_name">
                  Name
                </label>
                <input
                  className="lead-input"
                  type="text"
                  id="nf_name"
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="अपना नाम दर्ज करें"
                />
              </div>
              <div>
                <label className="lead-label" htmlFor="nf_phone">
                  Phone Number
                </label>
                <input
                  className="lead-input"
                  type="tel"
                  id="nf_phone"
                  name="phone"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  autoComplete="tel"
                  placeholder="फ़ोन नंबर डालें"
                />
              </div>
              <div>
                <label className="lead-label" htmlFor="nf_city">
                  City
                </label>
                <input
                  className="lead-input"
                  type="text"
                  id="nf_city"
                  name="city"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                  placeholder="अपना शहर डाले"
                />
              </div>
              <div>
                <label className="lead-label" htmlFor="nf_pincode">
                  Pincode
                </label>
                <input
                  className="lead-input"
                  type="text"
                  id="nf_pincode"
                  name="pincode"
                  required
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[1-9][0-9]{5}"
                  autoComplete="postal-code"
                  placeholder="अपना पिनकोड डालें"
                />
              </div>
            </div>
            <button type="submit" className="lead-submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </button>
            {error && (
              <div className="lead-message" role="status" aria-live="polite">
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
