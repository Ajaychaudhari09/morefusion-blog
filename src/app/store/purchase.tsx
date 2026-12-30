"use client";

import { useActionState } from "react";
import { checkout } from "./actions";

export default function Purchase({ product }: { product: string }) {
  const [message, action, pending] = useActionState(checkout, "");
  return <form action={action} className="platform-actions">
    <input type="hidden" name="product" value={product} />
    <button disabled={pending}>{pending ? "Opening checkout…" : "Pay in Razorpay test mode"}</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}
