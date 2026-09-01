"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { decodeJwtToken, type JwtDecodedResult } from "@/lib/tool-calculations";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsZXggQ2hlbiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTUxNjIzOTAyMiwiZXhwIjoxOTk5OTk5OTk5fQ.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";

export default function JwtDebugger() {
  const [token, setToken] = useState(SAMPLE_JWT);
  const [decoded, setDecoded] = useState<JwtDecodedResult | null>(() =>
    decodeJwtToken(SAMPLE_JWT)
  );

  const handleTokenChange = (val: string) => {
    setToken(val);
    if (!val.trim()) {
      setDecoded(null);
      return;
    }
    const res = decodeJwtToken(val);
    setDecoded(res);
  };

  const handleReset = () => {
    setToken("");
    setDecoded(null);
    toast.info("Cleared token");
  };

  const copyJson = (data: any, label: string) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success(`Copied ${label} JSON!`);
  };

  return (
    <div className="space-y-8">
      {/* Token Input */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-wider text-slate-700 ml-1">
            Encoded JWT Token String
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleTokenChange(SAMPLE_JWT)}
              className="text-xs font-bold text-primary hover:underline"
            >
              Load Sample Token
            </button>
            {token && (
              <button
                onClick={handleReset}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <textarea
          value={token}
          onChange={(e) => handleTokenChange(e.target.value)}
          className="w-full h-36 p-5 rounded-3xl bg-slate-950 text-slate-100 font-mono text-xs border-2 border-slate-800 focus:border-primary outline-hidden transition-all resize-none shadow-inner break-all"
          placeholder="Paste encoded JWT (header.payload.signature) here..."
        />
      </div>

      {decoded ? (
        <div className="space-y-6">
          {/* Claims Inspector Header */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                Algorithm:
              </span>
              <span className="px-3 py-1 bg-slate-900 text-white rounded-lg font-mono text-xs font-bold">
                {decoded.header.alg || "Unknown"}
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">
                Type:
              </span>
              <span className="px-3 py-1 bg-slate-200 text-slate-800 rounded-lg font-mono text-xs font-bold">
                {decoded.header.typ || "JWT"}
              </span>
            </div>

            {/* Expiration Status */}
            {decoded.isExpired !== undefined && (
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
                    decoded.isExpired
                      ? "bg-rose-100 text-rose-700 border border-rose-200"
                      : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  {decoded.isExpired ? "Token Expired" : "Active / Valid Time"}
                </span>
                {decoded.expiresAtFormatted && (
                  <span className="text-xs text-slate-500 font-medium">
                    (Expires: {decoded.expiresAtFormatted})
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-widest text-rose-600 ml-1">
                  Header (Algorithm &amp; Type)
                </label>
                <button
                  onClick={() => copyJson(decoded.header, "Header")}
                  className="text-xs text-slate-400 hover:text-slate-700 font-bold flex items-center gap-1"
                >
                  <Icons.copy className="w-3.5 h-3.5" /> Copy JSON
                </button>
              </div>
              <div className="p-6 rounded-3xl bg-slate-950 border-2 border-rose-950 font-mono text-xs overflow-x-auto shadow-sm">
                <pre className="text-rose-400 font-medium">
                  {JSON.stringify(decoded.header, null, 2)}
                </pre>
              </div>
            </div>

            {/* Payload */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-widest text-purple-600 ml-1">
                  Payload (Claims &amp; Data)
                </label>
                <button
                  onClick={() => copyJson(decoded.payload, "Payload")}
                  className="text-xs text-slate-400 hover:text-slate-700 font-bold flex items-center gap-1"
                >
                  <Icons.copy className="w-3.5 h-3.5" /> Copy JSON
                </button>
              </div>
              <div className="p-6 rounded-3xl bg-slate-950 border-2 border-purple-950 font-mono text-xs overflow-x-auto shadow-sm">
                <pre className="text-purple-300 font-medium">
                  {JSON.stringify(decoded.payload, null, 2)}
                </pre>
              </div>
            </div>
          </div>

          {/* Signature */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              Token Signature
            </label>
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-xs break-all text-slate-600">
              {decoded.signature || "(No signature)"}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center text-sm">
          {token.trim()
            ? "Invalid JWT format. A valid token consists of 3 dot-separated Base64URL sections."
            : "Paste a JWT above to inspect its decoded header, payload claims, and expiration status."}
        </div>
      )}

      {/* Security & Verification Disclaimer */}
      <div className="p-6 rounded-3xl bg-blue-50 border border-blue-200/80 text-blue-900 space-y-2">
        <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
          <Icons.shieldCheck className="w-4 h-4 text-blue-600" />
          Client-Side Decoding Notice
        </h4>
        <p className="text-xs text-blue-800 leading-relaxed font-medium">
          This debugger decodes and inspects the token structure completely in your local browser sandbox. Decoding does <strong>not</strong> cryptographically verify the signature without supplying the HMAC secret or RSA/ECDSA public key.
        </p>
      </div>
    </div>
  );
}
