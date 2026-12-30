"use client";

import { useState, useCallback, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import CopyButton from "@/components/shared/CopyButton";
import { toast } from "sonner";

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-=",
};

function samplePassword(alphabet: string, length: number, random: Pick<Crypto, "getRandomValues">) {
  const permitted = 256 - (256 % alphabet.length);
  const bytes = new Uint8Array(length);
  let password = "";
  while (password.length < length) {
    random.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte >= permitted) continue;
      password += alphabet[byte % alphabet.length];
      if (password.length === length) break;
    }
  }
  return password;
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const characters = Object.entries(CHARSETS)
    .filter(([key]) => options[key as keyof typeof options])
    .map(([, alphabet]) => alphabet)
    .join("");
  const bits = characters.length > 1 && password ? Math.floor(password.length * Math.log2(characters.length)) : 0;
  const strength = {
    score: Math.min(100, bits),
    label: bits >= 80 ? "Very strong" : bits >= 60 ? "Strong" : bits >= 40 ? "Moderate" : "Weak",
    color: bits >= 60 ? "bg-emerald-600" : bits >= 40 ? "bg-amber-600" : "bg-rose-600",
  };

  const generatePassword = useCallback(() => {
    try {
      setPassword(samplePassword(characters, length, globalThis.crypto));
      setError("");
    } catch {
      setPassword("");
      setError("Secure randomness is not available. Open this tool in a supported browser.");
    }
  }, [characters, length]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const toggleOption = (key: keyof typeof options) => {
    const nextOptions = { ...options, [key]: !options[key] };
    const anySelected = Object.values(nextOptions).some(Boolean);
    if (!anySelected) {
      toast.warning("At least one character set must remain active.");
      return;
    }
    setOptions(nextOptions);
  };

  return (
    <div className="space-y-12 max-w-2xl mx-auto animate-fade-in-up">
      {error && <p role="alert" className="tool-error p-3">{error}</p>}
      {/* Result Display */}
      <div className="relative group">
        <div className="w-full min-h-[6rem] bg-slate-950 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden border border-slate-800">
          <div className="text-xl sm:text-2xl font-mono font-black text-emerald-400 break-all pr-4">
            {password || (
              <span className="text-slate-500 text-sm font-sans italic">
                Enable character sets below to generate password
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              onClick={generatePassword}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center transition-all hover:rotate-180 cursor-pointer"
              aria-label="Regenerate Password"
              title="Regenerate"
            >
              <Icons.refresh className="w-5 h-5" />
            </button>
            {password && <CopyButton
              value={password}
              className="h-12 px-5 bg-primary text-white border-none cursor-pointer"
            />}
          </div>
        </div>

        {/* Strength Meter */}
        <div className="mt-4 px-2 space-y-2">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-slate-500">Estimated entropy: {bits} bits</span>
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-md text-white transition-colors duration-500 font-bold",
                strength.color
              )}
            >
              {strength.label}
            </span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              style={{ width: `${strength.score}%` }}
              className={cn("h-full transition-all duration-500", strength.color)}
            />
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="p-8 bg-white border-2 border-slate-100 rounded-[3rem] space-y-8 shadow-xs">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label htmlFor="password-length" className="text-xs font-black uppercase tracking-widest text-slate-700">
              Password Length
            </label>
            <span className="text-2xl font-black text-primary font-mono">{length}</span>
          </div>
          <input
            id="password-length"
            type="range"
            min="6"
            max="64"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            aria-label="Password length slider"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-bold">
            <span>6 chars</span>
            <span>16 (Recommended)</span>
            <span>32</span>
            <span>64 chars</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: "uppercase", label: "Uppercase (A-Z)" },
            { key: "lowercase", label: "Lowercase (a-z)" },
            { key: "numbers", label: "Numbers (0-9)" },
            { key: "symbols", label: "Symbols (!@#$...)" },
          ].map(({ key, label }) => {
            const isChecked = options[key as keyof typeof options];
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleOption(key as keyof typeof options)}
                className={cn(
                  "flex items-center justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer",
                  isChecked
                    ? "bg-primary/5 border-primary/30 text-slate-900 shadow-xs"
                    : "bg-white border-slate-100 text-slate-400 hover:border-slate-200"
                )}
              >
                <span className="text-xs font-black uppercase tracking-wide">{label}</span>
                <div
                  className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                    isChecked ? "bg-primary text-white" : "bg-slate-100 text-transparent"
                  )}
                >
                  <Icons.checkCircle className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pro Tip */}
      <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex gap-4 items-center">
        <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center rounded-xl shrink-0">
          <Icons.shield className="w-5 h-5" />
        </div>
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          <strong>Entropy Standard:</strong> Uses cryptographically secure browser randomness. Selected sets are allowed characters; no set is guaranteed to appear. This tool does not save or transmit generated passwords.
        </p>
      </div>
    </div>
  );
}
