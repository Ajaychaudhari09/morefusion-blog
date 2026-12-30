import { createHmac, timingSafeEqual } from "node:crypto";

export function razorpayAvailable() {
  return !!(process.env.RAZORPAY_KEY_ID?.startsWith("rzp_test_") && process.env.RAZORPAY_KEY_SECRET &&
    process.env.RAZORPAY_WEBHOOK_SECRET && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function validSignature(body: string, signature: string, secret: string) {
  if (!/^[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(body).digest();
  return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

export async function razorpay(path: string, data?: Record<string, unknown>) {
  if (!razorpayAvailable()) throw new Error("Razorpay test mode is unconfigured");
  const credentials = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const response = await fetch("https://api.razorpay.com/v1" + path, {
    method: data ? "POST" : "GET",
    headers: { Authorization: `Basic ${credentials}`, "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`Razorpay HTTP ${response.status}`);
  return response.json();
}
