"use client";
import { useActionState } from "react";
import { accountAccess } from "./actions";

export default function AccountForm() {
  const [message, action, pending] = useActionState(accountAccess, "");
  return <form className="platform-actions" action={action}>
    <label>Email<input name="email" type="email" autoComplete="username" required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
    <button name="intent" value="login" disabled={pending}>Sign in</button>
    <button name="intent" value="register" disabled={pending}>Create account</button>
    {message && <p role="status">{message}</p>}
  </form>;
}
