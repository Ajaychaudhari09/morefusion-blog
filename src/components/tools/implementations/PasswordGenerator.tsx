"use client";

import { useState, useCallback, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import CopyButton from "@/components/shared/CopyButton";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState({ score: 0, label: "Very Weak", color: "bg-red-500" });

  const generatePassword = useCallback(() => {
    const charset = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-=",
    };

    let characters = "";
    if (options.uppercase) characters += charset.uppercase;
    if (options.lowercase) characters += charset.lowercase;
    if (options.numbers) characters += charset.numbers;
    if (options.symbols) characters += charset.symbols;

    if (!characters) {
      setPassword("");
      return;
    }

    let result = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      result += characters[array[i] % characters.length];
    }

    setPassword(result);
  }, [length, options]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  useEffect(() => {
    if (!password) {
      setStrength({ score: 0, label: "None", color: "bg-slate-200" });
      return;
    }

    let score = 0;
    if (password.length > 8) score += 20;
    if (password.length > 12) score += 20;
    if (/[A-Z]/.test(password)) score += 15;
    if (/[a-z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;

    let label = "Very Weak";
    let color = "bg-red-500";

    if (score > 80) { label = "Inpenetrable"; color = "bg-primary"; }
    else if (score > 60) { label = "Strong"; color = "bg-green-500"; }
    else if (score > 40) { label = "Medium"; color = "bg-yellow-500"; }
    else if (score > 20) { label = "Weak"; color = "bg-orange-500"; }

    setStrength({ score, label, color });
  }, [password]);

  return (
    <div className="space-y-12 max-w-2xl mx-auto animate-fade-in-up">
      {/* Result Display */}
      <div className="relative group">
        <div className="w-full h-24 bg-slate-900 rounded-3xl p-8 flex items-center justify-between overflow-hidden">
          <div className="text-2xl md:text-3xl font-mono font-black text-white truncate pr-12">
            {password || "No Options Selected"}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={generatePassword}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center transition-all hover:rotate-180"
            >
              <Icons.refresh className="w-5 h-5" />
            </button>
            <CopyButton value={password} className="h-12 bg-primary text-white border-none" />
          </div>
        </div>
        
        {/* Strength Meter */}
        <div className="mt-4 px-2 space-y-2">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-text-tertiary">Security Strength</span>
            <span className={cn("px-2 py-0.5 rounded-md text-white transition-colors duration-500", strength.color)}>{strength.label}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              style={{ width: `${strength.score}%` }}
              className={cn("h-full transition-all duration-500", strength.color)}
            />
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="p-8 skeuomorphism rounded-[3rem] space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Password Length</label>
            <span className="text-xl font-black text-primary">{length}</span>
          </div>
          <input 
            type="range" 
            min="6" 
            max="64" 
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(options).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setOptions(prev => ({ ...prev, [key]: !value }))}
              className={cn(
                "flex items-center justify-between p-5 rounded-2xl border-2 transition-all group",
                value 
                  ? "bg-primary/5 border-primary/20 text-slate-900" 
                  : "bg-white border-slate-100 text-text-tertiary"
              )}
            >
              <span className="text-sm font-black uppercase tracking-wide">{key}</span>
              <div className={cn(
                "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                value ? "bg-primary text-white" : "bg-slate-100"
              )}>
                {value && <Icons.checkCircle className="w-4 h-4" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pro Tip */}
      <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex gap-4 items-center">
        <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center rounded-xl shrink-0">
          <Icons.shield className="w-5 h-5" />
        </div>
        <p className="text-xs text-text-secondary font-medium leading-relaxed">
          <strong>Security Tip:</strong> Use a combination of all character types and a length of at least 16 for maximum security against modern hacking tools.
        </p>
      </div>
    </div>
  );
}
