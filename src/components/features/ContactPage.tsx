"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import { ArrowUpRight, MessageSquare, LifeBuoy } from "lucide-react";
import { Icons } from "@/lib/icons";

const social = "https://instagram.com/ajaychaudhari09";

export default function ContactPage({ formAvailable }: { formAvailable: boolean }) {
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "ready") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("website")) { setStatus("sent"); return; }
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fields.get("email"),
          message: `Subject: ${fields.get("subject")}\n\nName: ${fields.get("name")}\n\n${fields.get("message")}`,
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(typeof data?.error === "string" ? data.error : "Could not send your message right now.");
        setStatus("ready");
      } else {
        form.reset();
        setStatus("sent");
      }
    } catch {
      setError("Could not connect. Please use the Instagram contact link instead.");
      setStatus("ready");
    }
  }

  return (
    <main className="edition mf-information mf-contact-page">
      <header className="mf-info-heading">
        <p className="edition-kicker">MoreFusion · Contact</p>
        <h1>Get in touch.</h1>
        <p>Report a tool issue, suggest a topic, or flag an article correction.</p>
      </header>
      <div className="mf-contact-grid">
        <section className="mf-info-panel">
          <div className="mf-contact-title"><DimensionalIcon name="mailPlus"/><div><h2>Contact the founder</h2><p>Send a direct message on Instagram.</p></div></div>
          <a href={social} className="mf-contact-primary"><Icons.instagram className="w-5 h-5" /> Instagram · @ajaychaudhari09 <ArrowUpRight size={14} aria-hidden="true" /></a>
          <p className="mf-contact-note">Email support is not currently available. Never send passwords, identity documents or confidential files.</p>
          <Link href="/faq"><LifeBuoy size={16} aria-hidden="true" /> Browse support topics <span aria-hidden="true">→</span></Link>
        </section>
        {!formAvailable && <section className="mf-info-panel mf-contact-guide">
          <h2><Icons.listChecks size={20} aria-hidden="true"/> What to include</h2>
          <ul><li><strong>Tool issue</strong><span>Page URL, expected result, and what happened. Use made-up inputs.</span></li><li><strong>Article correction</strong><span>Article link, the statement to correct, and a source if available.</span></li><li><strong>New idea</strong><span>Which task or topic would help you and why.</span></li></ul>
        </section>}
        {formAvailable && <section className="mf-info-panel">
          <h2><MessageSquare size={18} aria-hidden="true" /> Send a message</h2>
          {status === "sent" ? <div>
            <p role="status">Message received.</p>
            <button className="mf-form-button" onClick={() => setStatus("ready")}>Write another message</button>
          </div> : (
            <form className="mf-contact-form" onSubmit={submit} aria-busy={status === "sending"}>
              <input hidden name="website" autoComplete="off" tabIndex={-1} />
              <div className="mf-form-pair">
                <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
                <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              <label>Subject<select name="subject"><option>Tool bug</option><option>Article correction</option><option>New tool suggestion</option><option>Something else</option></select></label>
              <label>Message<textarea name="message" required maxLength={4600} rows={5} placeholder="What did you try, and what happened?" /></label>
              {error && <p role="alert" className="mf-contact-error">{error}</p>}
              <button className="mf-form-button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
            </form>
          )}
        </section>}
      </div>
    </main>
  );
}
