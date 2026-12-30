import { razorpay, razorpayAvailable, validSignature } from "@/lib/platform/razorpay";
import { serviceDatabase } from "@/lib/platform/supabase";

export async function POST(request: Request) {
  const database = serviceDatabase();
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!database || !secret || !razorpayAvailable()) return new Response(null, { status: 503 });
  const raw = await request.text();
  if (raw.length > 1000000) return new Response(null, { status: 413 });
  if (!validSignature(raw, request.headers.get("x-razorpay-signature") ?? "", secret)) {
    return new Response(null, { status: 401 });
  }

  try {
    const { event, payload } = JSON.parse(raw);
    if (event === "payment_link.paid") {
      const link = payload.payment_link?.entity;
      const payment = payload.payment?.entity;
      if (!link || !payment || !/^pay_[a-zA-Z0-9]+$/.test(payment.id)) return new Response(null, { status: 400 });
      const { data: order, error } = await database.from("orders").select("id,amount,status,payment_id,payment_link_id")
        .eq("id", link.reference_id).maybeSingle();
      if (error || !order?.payment_link_id) return new Response(null, { status: 503 });
      if (order.status !== "pending" && order.status !== "expired") return new Response(null, { status: 204 });

      const verified = await razorpay("/payments/" + payment.id);
      if (order.payment_link_id !== link.id || link.status !== "paid" ||
          link.currency !== "INR" || link.amount_paid !== order.amount ||
          verified.currency !== "INR" || verified.amount !== order.amount ||
          verified.order_id !== payment.order_id || !verified.order_id ||
          !["captured", "refunded"].includes(verified.status)) return new Response(null, { status: 422 });

      const { error: updateError } = await database.from("orders").update({
        payment_id: verified.id,
        status: verified.amount_refunded >= order.amount ? "refunded" : "paid",
      }).eq("id", order.id).in("status", ["pending", "expired"]);
      if (updateError) return new Response(null, { status: 503 });
    }

    if (event === "refund.processed") {
      const refund = payload.refund?.entity;
      if (!refund || !/^pay_[a-zA-Z0-9]+$/.test(refund.payment_id)) return new Response(null, { status: 400 });
      const payment = await razorpay("/payments/" + refund.payment_id);
      if (payment.amount_refunded >= payment.amount) {
        const { data, error } = await database.from("orders").update({ status: "refunded" })
          .eq("payment_id", payment.id).select("id");
        if (error || !data.length) return new Response(null, { status: 503 });
      }
    }
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
