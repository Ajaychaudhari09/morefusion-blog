"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { calculateGst, type GstCalculationResult, type GstMode } from "@/lib/tool-calculations";

const CURRENCIES = ["₹", "$", "€", "£"];
const STANDARD_GST_RATES = ["3", "5", "12", "18", "28"];

export default function GstCalculator() {
  const [currency, setCurrency] = useState("₹");
  const [mode, setMode] = useState<GstMode>("add");
  const [amount, setAmount] = useState("1000");
  const [gstRate, setGstRate] = useState("18");
  const [result, setResult] = useState<GstCalculationResult | null>(() =>
    calculateGst(1000, 18, "add")
  );

  const computeGst = () => {
    const amt = parseFloat(amount);
    const rate = parseFloat(gstRate);

    if (isNaN(amt) || amt <= 0) {
      toast.error("Please enter a valid positive amount");
      return;
    }
    if (isNaN(rate) || rate < 0) {
      toast.error("Please enter a valid tax rate percentage");
      return;
    }

    const res = calculateGst(amt, rate, mode);
    if (!res) {
      toast.error("Failed to compute GST calculation.");
      return;
    }

    setResult(res);
    toast.success("GST Calculated!");
  };

  const handleReset = () => {
    setAmount("");
    setResult(null);
    toast.info("Calculator reset");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {/* Mode Switch: Add vs Remove GST */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => {
                setMode("add");
                const amt = parseFloat(amount);
                const rate = parseFloat(gstRate);
                if (!isNaN(amt) && !isNaN(rate)) setResult(calculateGst(amt, rate, "add"));
              }}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                mode === "add"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              onClick={() => {
                setMode("remove");
                const amt = parseFloat(amount);
                const rate = parseFloat(gstRate);
                if (!isNaN(amt) && !isNaN(rate)) setResult(calculateGst(amt, rate, "remove"));
              }}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                mode === "remove"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Remove / Extract GST (Inclusive)
            </button>
          </div>

          {/* Amount Input */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                {mode === "add" ? "Net / Base Amount" : "Total / Gross Amount"}
              </label>
              <div className="flex gap-1">
                {CURRENCIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`w-7 h-7 rounded-lg font-bold text-xs transition-all ${
                      currency === c
                        ? "bg-primary text-white"
                        : "text-slate-500 hover:bg-slate-200"
                    }`}
                    aria-label={`Select currency ${c}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black text-lg">
                {currency}
              </span>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1000"
                className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          {/* GST Slab Selector */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              GST Rate Slab (%)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {STANDARD_GST_RATES.map((rate) => (
                <button
                  key={rate}
                  onClick={() => setGstRate(rate)}
                  className={`h-12 rounded-xl font-black text-sm transition-all border-2 ${
                    gstRate === rate
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-white border-slate-100 text-slate-600 hover:border-primary/30"
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
            <input
              type="number"
              min="0"
              step="0.1"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              className="w-full h-12 px-6 rounded-xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-sm"
              placeholder="Custom Rate %"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={computeGst}
              className="btn-primary h-14 rounded-2xl flex-1"
            >
              Calculate GST
            </button>
            <button
              onClick={handleReset}
              className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Results Overview */}
        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl space-y-5 animate-fade-in">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">
                  Base Amount
                </span>
                <span className="text-xl font-black text-slate-900">
                  {currency}{result.formattedBaseAmount}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">
                  Total GST ({result.gstRate}%)
                </span>
                <span className="text-xl font-black text-primary">
                  + {currency}{result.formattedGstAmount}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">
                  Final Gross Amount
                </span>
                <span className="text-3xl font-black text-slate-950">
                  {currency}{result.formattedTotalAmount}
                </span>
              </div>

              {/* Tax Component Breakdown (CGST + SGST or IGST) */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                  Tax Components Breakdown
                </span>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 font-bold block">CGST ({(result.gstRate / 2).toFixed(1)}%)</span>
                    <span className="font-black text-slate-900">{currency}{result.formattedCgst}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold block">SGST ({(result.gstRate / 2).toFixed(1)}%)</span>
                    <span className="font-black text-slate-900">{currency}{result.formattedSgst}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200/60 text-xs">
                  <span className="text-slate-500 font-bold block">Or Interstate IGST ({result.gstRate}%)</span>
                  <span className="font-black text-slate-900">{currency}{result.formattedIgst}</span>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `Base: ${currency}${result.formattedBaseAmount} | GST (${result.gstRate}%): ${currency}${result.formattedGstAmount} | Total: ${currency}${result.formattedTotalAmount}`
                    );
                    toast.success("GST breakdown copied to clipboard!");
                  }}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
                >
                  <Icons.copy className="w-3.5 h-3.5" />
                  Copy Breakdown
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic">
              Enter amount to see GST breakdown
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.calculator className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Tax Calculation Reference</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Use &quot;Add GST&quot; to calculate tax on net item prices. Use &quot;Remove / Extract GST&quot; when you have an invoice total and need to extract the original tax-exclusive price and tax portion.
        </p>
      </div>
    </div>
  );
}
