"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function JwtDebugger() {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<{
    header: any;
    payload: any;
    signature: string;
    valid: boolean;
  } | null>(null);

  const decodeJwt = () => {
    if (!token) return;
    
    try {
      const parts = token.split(".");
      if (parts.length !== 3) {
        toast.error("Invalid JWT format (must have 3 parts)");
        setDecoded(null);
        return;
      }

      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));
      const signature = parts[2];

      setDecoded({
        header,
        payload,
        signature,
        valid: true
      });
      toast.success("JWT Decoded!");
    } catch (e) {
      toast.error("Error decoding JWT. Check if it's base64 encoded.");
      setDecoded(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Encoded Token</label>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="w-full h-40 p-6 rounded-3xl bg-slate-900 text-primary-light font-mono text-sm border-2 border-slate-800 focus:border-primary outline-none transition-all resize-none shadow-inner"
          placeholder="Paste your JWT here..."
        />
        <button onClick={decodeJwt} className="btn-primary w-full h-14 rounded-2xl">Decode JWT</button>
      </div>

      {decoded ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Header</label>
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 font-mono text-sm overflow-x-auto shadow-sm">
              <pre className="text-red-500">{JSON.stringify(decoded.header, null, 2)}</pre>
            </div>
            
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Signature</label>
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 font-mono text-xs break-all text-slate-400 shadow-sm">
              {decoded.signature}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Payload</label>
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-100 font-mono text-sm overflow-x-auto shadow-sm">
              <pre className="text-primary">{JSON.stringify(decoded.payload, null, 2)}</pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center">
          Paste a token to see the decoded header and payload.
        </div>
      )}

      <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10 relative overflow-hidden">
        <Icons.shieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 text-primary opacity-5" />
        <h3 className="text-lg font-bold text-primary mb-2">Security Warning</h3>
        <p className="text-slate-600 text-sm leading-relaxed max-w-xl font-medium">
          Decoding happens entirely in your browser. Your token is never sent to any server. However, never paste sensitive production tokens on untrusted websites.
        </p>
      </div>
    </div>
  );
}
