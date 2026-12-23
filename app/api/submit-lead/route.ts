/**
 * Receives an order lead from the landing page form and forwards it to the
 * lead endpoint configured in LEAD_API_URL (server-side, so the endpoint is
 * never exposed to the browser).
 *
 * Request / forwarded body: { name, phone, city, pincode, sub1, sub2 }
 * The upstream endpoint must reply with JSON containing { "success": true }.
 */

const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const INDIAN_PINCODE = /^[1-9]\d{5}$/;
const GENERIC_ERROR = "Unable to submit your details. Please try again.";

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const lead = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 20).replace(/\D/g, ""),
    city: clean(body.city, 100),
    pincode: clean(body.pincode, 10).replace(/\D/g, ""),
    sub1: clean(body.sub1, 200),
    sub2: clean(body.sub2, 200) || "Website",
  };

  if (!lead.name || !lead.phone || !lead.city || !lead.pincode) {
    return Response.json({ success: false, message: "Please fill in all fields." }, { status: 400 });
  }
  if (!INDIAN_MOBILE.test(lead.phone)) {
    return Response.json(
      { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 },
    );
  }
  if (!INDIAN_PINCODE.test(lead.pincode)) {
    return Response.json({ success: false, message: "Please enter a valid 6-digit pincode." }, { status: 400 });
  }

  const endpoint = process.env.LEAD_API_URL;
  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without an endpoint: accept and log instead of forwarding.
      console.info("[submit-lead] LEAD_API_URL not set, lead not forwarded:", lead);
      return Response.json({ success: true });
    }
    console.error("[submit-lead] LEAD_API_URL is not configured; lead was NOT saved.");
    return Response.json({ success: false, message: GENERIC_ERROR }, { status: 500 });
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const data = (await upstream.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (upstream.ok && data?.success === true) {
      return Response.json({ success: true });
    }

    console.error("[submit-lead] upstream rejected lead:", upstream.status, data);
    const message = typeof data?.message === "string" && data.message ? data.message : GENERIC_ERROR;
    return Response.json({ success: false, message }, { status: 502 });
  } catch (error) {
    console.error("[submit-lead] could not reach lead endpoint:", error);
    return Response.json(
      { success: false, message: "Unable to submit right now. Please try again." },
      { status: 502 },
    );
  }
}
