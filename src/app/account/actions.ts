"use server";
import { redirect } from "next/navigation";
import { sessionDatabase } from "@/lib/platform/supabase";

export async function accountAccess(_: string, form: FormData) {
  const database = await sessionDatabase();
  if (!database) return "Accounts are currently unavailable.";
  const credentials = { email: String(form.get("email") ?? "").trim(), password: String(form.get("password") ?? "") };
  if (form.get("intent") === "register") {
    if (credentials.password.length < 12) return "Use at least 12 characters for your password.";
    const { error } = await database.auth.signUp(credentials);
    return error ? "Could not create the account. Check the email and password." : "Check your email to confirm your account.";
  }
  const { error } = await database.auth.signInWithPassword(credentials);
  if (error) return "Sign-in failed. Check your credentials and try again.";
  redirect("/account");
}

export async function accountSignOut() {
  const database = await sessionDatabase();
  await database?.auth.signOut();
  redirect("/account");
}
