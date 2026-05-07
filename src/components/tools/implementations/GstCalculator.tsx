"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function GstCalculator() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState("18");
  const [result, setResult] = useState<{ original: number; gst: number; total: number; exclusive: number } | null>(null);

  const calculateGst = () => {
    if (!amount) {
      toast.error("Please enter an amount");
      return;
    }

    const amt = parseFloat(amount);
    const rate = parseFloat(gstRate);

    if (isNaN(amt) || amt <= 0) {
      toast.error("Invalid amount");
      return;
    }

    const gstAmount = (amt * rate) / 100;
    const totalAmount = amt + gstAmount;
    const exclusiveAmount = amt / (1 + rate / 100);

    setResult({
      original: amt,
      gst: parseFloat(gstAmount.toFixed(2)),
      total: parseFloat(totalAmount.toFixed(2)),
      exclusive: parseFloat((amt - exclusiveAmount).toFixed(2))
    });
    toast.success("GST Calculated!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1000"
                className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              GST Rate (%)
            </label>
            <div className="grid grid-cols-4 gap-3">
              {["5", "12", "18", "28"].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setGstRate(rate)}
                  className={`h-12 rounded-xl font-black transition-all border-2 ${
                    gstRate === rate
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                      : "bg-white border-slate-100 text-slate-600 hover:border-primary/30"
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
            <input
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              className="w-full h-12 px-6 rounded-xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-sm"
              placeholder="Custom Rate"
            />
          </div>

          <button
            onClick={calculateGst}
            className="btn-primary w-full h-14 rounded-2xl"
          >
            Calculate GST
          </button>
        </div>

        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl space-y-6 animate-fade-in-up">
              <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">Base Amount</span>
                <span className="text-xl font-black text-slate-900">${result.original}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">GST ({gstRate}%)</span>
                <span className="text-xl font-black text-primary">+ ${result.gst}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">Total Amount</span>
                <span className="text-4xl font-black text-gradient tabular-nums">${result.total}</span>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic">
              Enter amount to see breakdown
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.calculator className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Tax Calculation Logic</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          This tool calculates GST added to the base amount. It also shows the GST component if the base amount was already tax-inclusive.
        </p>
      </div>
    </div>
  );
}
