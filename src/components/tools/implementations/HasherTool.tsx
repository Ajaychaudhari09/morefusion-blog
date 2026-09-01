"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { md5 } from "@/lib/tool-calculations";

interface HashesMap {
  md5: string;
  sha1: string;
  sha256: string;
  sha384: string;
  sha512: string;
}

export default function HasherTool() {
  const [input, setInput] = useState("Hello World!");
  const [uppercase, setUppercase] = useState(false);
  const [hashes, setHashes] = useState<HashesMap>({
    md5: "",
    sha1: "",
    sha256: "",
    sha384: "",
    sha512: "",
  });

  const computeHashes = async (text: string) => {
    if (!text) {
      setHashes({ md5: "", sha1: "", sha256: "", sha384: "", sha512: "" });
      return;
    }

    try {
      const md5Result = md5(text);

      const msgUint8 = new TextEncoder().encode(text);
      const [buf1, buf256, buf384, buf512] = await Promise.all([
        crypto.subtle.digest("SHA-1", msgUint8),
        crypto.subtle.digest("SHA-256", msgUint8),
        crypto.subtle.digest("SHA-384", msgUint8),
        crypto.subtle.digest("SHA-512", msgUint8),
      ]);

      const toHex = (buffer: ArrayBuffer) =>
        Array.from(new Uint8Array(buffer))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");

      setHashes({
        md5: md5Result,
        sha1: toHex(buf1),
        sha256: toHex(buf256),
        sha384: toHex(buf384),
        sha512: toHex(buf512),
      });
    } catch {
      toast.error("Hashing computation failed.");
    }
  };

  useEffect(() => {
    computeHashes(input);
  }, [input]);

  const copyHash = (val: string, label: string) => {
    const formatted = uppercase ? val.toUpperCase() : val.toLowerCase();
    navigator.clipboard.writeText(formatted);
    toast.success(`Copied ${label} hash!`);
  };

  const copyAll = () => {
    const content = [
      `MD5: ${uppercase ? hashes.md5.toUpperCase() : hashes.md5}`,
      `SHA-1: ${uppercase ? hashes.sha1.toUpperCase() : hashes.sha1}`,
      `SHA-256: ${uppercase ? hashes.sha256.toUpperCase() : hashes.sha256}`,
      `SHA-384: ${uppercase ? hashes.sha384.toUpperCase() : hashes.sha384}`,
      `SHA-512: ${uppercase ? hashes.sha512.toUpperCase() : hashes.sha512}`,
    ].join("\n");
    navigator.clipboard.writeText(content);
    toast.success("Copied all hashes to clipboard!");
  };

  return (
    <div className="space-y-8">
      {/* Input Area */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-wider text-slate-700 ml-1">
            Input Plaintext String
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
                className="w-4 h-4 rounded-md text-primary focus:ring-primary border-slate-300"
              />
              UPPERCASE Hex
            </label>
            {input && (
              <button
                onClick={() => setInput("")}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste text to generate instant cryptographic hashes..."
          className="w-full h-32 p-5 bg-white border-2 border-slate-100 rounded-3xl font-mono text-sm outline-hidden focus:border-primary transition-all resize-none shadow-sm text-slate-900"
        />
      </div>

      {/* Multi-Hash Live Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-wider text-slate-700 ml-1">
            Live Hash Digests
          </label>
          {input && (
            <button
              onClick={copyAll}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
            >
              <Icons.copy className="w-3.5 h-3.5" /> Copy All Hashes
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            {
              id: "md5",
              name: "MD5 (128-bit)",
              val: hashes.md5,
              badge: "Legacy Checksum (Non-Cryptographic)",
              badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
            },
            {
              id: "sha1",
              name: "SHA-1 (160-bit)",
              val: hashes.sha1,
              badge: "Legacy SHA-1",
              badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
            },
            {
              id: "sha256",
              name: "SHA-256 (256-bit)",
              val: hashes.sha256,
              badge: "Recommended Standard",
              badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
            },
            {
              id: "sha384",
              name: "SHA-384 (384-bit)",
              val: hashes.sha384,
              badge: "High Security",
              badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
            },
            {
              id: "sha512",
              name: "SHA-512 (512-bit)",
              val: hashes.sha512,
              badge: "Maximum Security",
              badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
            },
          ].map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white border-2 border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:border-primary/20 transition-all"
            >
              <div className="min-w-0 pr-4 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                    {item.name}
                  </span>
                  <span
                    className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-600 break-all leading-relaxed">
                  {item.val
                    ? uppercase
                      ? item.val.toUpperCase()
                      : item.val.toLowerCase()
                    : "—"}
                </p>
              </div>

              <button
                onClick={() => copyHash(item.val, item.name)}
                disabled={!item.val}
                className="self-end sm:self-auto p-3 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-colors shrink-0"
                aria-label={`Copy ${item.name}`}
              >
                <Icons.copy className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.shieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 text-emerald-400" />
        <h3 className="text-lg font-bold mb-2">Cryptographic Safety &amp; MD5 Notice</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          SHA-256 and SHA-512 hashes are computed using the browser’s native <code>crypto.subtle</code> Web Crypto API. MD5 is provided strictly for file checksums and legacy compatibility; it should never be used for storing passwords or securing sensitive authentication data.
        </p>
      </div>
    </div>
  );
}
