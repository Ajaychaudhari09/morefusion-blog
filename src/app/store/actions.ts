"use server";

import { redirect } from "next/navigation";
import { sessionDatabase, serviceDatabase } from "@/lib/platform/supabase";
import { razorpay, razorpayAvailable } from "@/lib/platform/razorpay";

function isCheckoutUrl(value: string) {
  try {
    const url = new URL(value);
    return url.origin === "https://rzp.io" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export async function checkout(_: string, form: FormData) {
  const database = await sessionDatabase();
  const service = serviceDatabase();
  if (!database || !service || !razorpayAvailable()) return "Test checkout is currently unavailable.";
  const { data: { user } } = await database.auth.getUser();
  if (!user?.email || !user.email_confirmed_at) redirect("/account");
  const productId = String(form.get("product") ?? "");
  const { data: product } = await database.from("products").select("id,title,price_paise")
    .eq("id", productId).lte("publish_at", new Date().toISOString()).maybeSingle();
  if (!product) return "This product is unavailable.";
  const { data: owned } = await database.rpc("owns_product", { product: product.id });
  if (owned) redirect("/account");

  const now = new Date();
  const { error: expireError } = await service.from("orders").update({ status: "expired" })
    .eq("user_id", user.id).eq("product_id", product.id).eq("status", "pending").lte("expires_at", now.toISOString());
  if (expireError) return "Checkout is currently unavailable.";

  const expiresAt = new Date(now.getTime() + 30 * 60000);
  const { data: order, error: insertError } = await service.from("orders").insert({
    user_id: user.id, product_id: product.id, amount: product.price_paise, expires_at: expiresAt.toISOString(),
  }).select("id").single();
  if (insertError?.code === "23505") {
    const { data: active } = await service.from("orders").select("checkout_url")
      .eq("user_id", user.id).eq("product_id", product.id).eq("status", "pending").maybeSingle();
    if (active?.checkout_url && isCheckoutUrl(active.checkout_url)) redirect(active.checkout_url);
    return "A checkout is being prepared. Try again in a moment.";
  }
  if (!order) return "The order could not be created.";

  let checkoutUrl: URL;
  try {
    const link = await razorpay("/payment_links", {
      amount: product.price_paise,
      currency: "INR",
      accept_partial: false,
      description: product.title,
      reference_id: order.id,
      customer: { email: user.email },
      notify: { email: false, sms: false },
      expire_by: Math.floor(expiresAt.getTime() / 1000),
    });
    checkoutUrl = new URL(link.short_url);
    if (!isCheckoutUrl(checkoutUrl.href) || !/^plink_[a-zA-Z0-9]+$/.test(link.id)) throw new Error("Invalid link");
    const { error } = await service.from("orders").update({ payment_link_id: link.id, checkout_url: checkoutUrl.href }).eq("id", order.id);
    if (error) throw error;
  } catch {
    await service.from("orders").update({ status: "expired" }).eq("id", order.id).is("payment_link_id", null);
    return "The payment link could not be created. No purchase was unlocked.";
  }
  redirect(checkoutUrl.href);
}
