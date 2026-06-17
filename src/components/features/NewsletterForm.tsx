"use client";

import { useState } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  variant?: "default" | "compact";
  className?: string;
}

export default function NewsletterForm({ variant = "default", className }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    // Spam protection: check honeypot
    if (honeypot) {
      console.warn("Spam detected via honeypot");
      setStatus("ok"); // Silently fail to spammer
      return;
    }

    if (!email || !email.includes("@")) return;
    setStatus("sending");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error("Failed to subscribe");

      setStatus("ok");
      setEmail("");
      
      // Reset status after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  }

  if (variant === "compact") {
    return (
      <form className={cn("relative group w-full", className)} onSubmit={onSubmit}>
        <div className="hidden" aria-hidden="true">
          <input 
            type="text" 
            name="b_name" 
            tabIndex={-1} 
            value={honeypot} 
            onChange={(e) => setHoneypot(e.target.value)} 
          />
        </div>
        <div className="relative">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 focus:bg-white/20 focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all text-sm pr-28 text-white placeholder:text-white/40"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === "sending" || status === "ok"}
          />
          <button
            className={cn(
              "absolute right-1.5 top-1.5 bottom-1.5 px-6 flex items-center justify-center rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-xl",
              status === "ok" 
                ? "bg-success text-white shadow-success/20" 
                : "bg-primary text-white shadow-primary/30 hover:bg-primary/90 hover:scale-[1.02]"
            )}
            type="submit"
            disabled={status === "sending" || status === "ok"}
          >
            {status === "sending" ? (
              <Icons.loader className="w-4 h-4 animate-spin" />
            ) : status === "ok" ? (
              <Icons.check className="w-4 h-4" />
            ) : (
              "Join"
            )}
          </button>
        </div>
        {status === "error" && (
          <p className="absolute -bottom-6 left-0 text-[10px] text-danger font-black uppercase tracking-tighter animate-fade-in">
            Error. Please try again.
          </p>
        )}
      </form>
    );
  }

  return (
    <form className={cn("flex flex-col gap-6 w-full", className)} onSubmit={onSubmit}>
      <div className="hidden" aria-hidden="true">
        <input 
          type="text" 
          name="b_name" 
          tabIndex={-1} 
          value={honeypot} 
          onChange={(e) => setHoneypot(e.target.value)} 
        />
      </div>
      <div className="relative group">
        <div className="absolute -inset-1 bg-linear-to-r from-primary via-secondary to-accent rounded-[2rem] opacity-20 group-hover:opacity-40 blur-lg transition-opacity duration-500" />
        <input
          className="relative w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-2xl text-white text-lg placeholder:text-white/30"
          placeholder="name@company.com"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          disabled={status === "sending" || status === "ok"}
        />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40 group-hover:text-primary transition-colors">
          <Icons.mail className="w-6 h-6" />
        </div>
        {status === "ok" && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-success">
            <Icons.check className="w-6 h-6 animate-bounce" />
          </div>
        )}
      </div>
      
      <button
        className={cn(
          "relative group overflow-hidden px-8 py-6 rounded-3xl font-black text-xl tracking-tight transition-all duration-300 active:scale-[0.98] shadow-2xl",
          status === "ok" 
            ? "bg-success text-white shadow-success/40" 
            : "bg-primary text-white shadow-primary/40 hover:shadow-primary/60"
        )}
        type="submit"
        disabled={status === "sending" || status === "ok"}
      >
        <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        <span className="relative z-10 flex items-center justify-center gap-3">
          {status === "sending" ? (
            <>
              <Icons.loader className="w-6 h-6 animate-spin" />
              Initializing...
            </>
          ) : status === "ok" ? (
            <>
              <Icons.sparkles className="w-6 h-6" />
              Welcome to the Fusion!
            </>
          ) : (
            <>
              Join the Fusion
              <Icons.zap className="w-6 h-6 group-hover:scale-125 transition-transform" />
            </>
          )}
        </span>
      </button>

      {status === "error" && (
        <p className="text-sm text-danger font-black text-center uppercase tracking-widest animate-pulse">
          Subscription failed. Try again.
        </p>
      )}
      
      <div className="flex items-center justify-center gap-6 pt-4">
        {[
          "Weekly tech insights",
          "No spam",
          "One-click unsubscribe"
        ].map((item, i) => (
          <span key={i} className="flex items-center gap-2 text-[10px] text-white/40 uppercase font-black tracking-[0.2em]">
            <span className="w-1 h-1 rounded-full bg-primary" />
            {item}
          </span>
        ))}
      </div>
    </form>
  );
}
