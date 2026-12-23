import { after } from "next/server";
import { createOrder } from "@/lib/orders";

/**
 * Receives an order from the landing page form and saves it to
 * dbo.TblOrders (RishikulHerbs) with an OrderId like RKHVKB00001.
 * The customer only sees success once the order is stored.
 *
 * Request body: { name, phone, city, pincode, sub1, sub2 }
 *
 * Optional: if LEAD_API_URL is set, the lead is also forwarded there after
 * the response is sent (best effort; it never blocks or fails the order).
 */

const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const INDIAN_PINCODE = /^[1-9]\d{5}$/;
const GENERIC_ERROR = "Unable to submit your details. Please try again.";

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Domain the order came from, e.g. "example.com" (no port, no "www."). */
function siteDomain(request: Request): string {
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0] ||
    request.headers.get("host") ||
    new URL(request.url).host;
  return host.trim().toLowerCase().replace(/:\d+$/, "").replace(/^www\./, "") || "Website";
}

type Lead = { name: string; phone: string; city: string; pincode: string; sub1: string; sub2: string };

async function forwardLead(endpoint: string, lead: Lead) {
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const data = (await upstream.json().catch(() => null)) as { success?: boolean } | null;
    if (!upstream.ok || data?.success !== true) {
      console.error("[submit-lead] LEAD_API_URL rejected lead:", upstream.status, data);
    }
  } catch (error) {
    console.error("[submit-lead] could not reach LEAD_API_URL:", error);
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const lead: Lead = {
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

  let orderId: string;
  try {
    orderId = await createOrder({
      name: lead.name,
      phone: lead.phone,
      city: lead.city,
      pincode: lead.pincode,
      websiteSource: siteDomain(request),
      trafficSource: lead.sub2,
    });
  } catch (error) {
    console.error("[submit-lead] order was NOT saved to TblOrders:", error);
    return Response.json({ success: false, message: GENERIC_ERROR }, { status: 500 });
  }

  const endpoint = process.env.LEAD_API_URL;
  if (endpoint) after(() => forwardLead(endpoint, lead));

  return Response.json({ success: true, orderId });
}
