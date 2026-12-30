"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { calculateDiscount } from "@/lib/tool-calculations";

const CURRENCIES = ["$", "₹", "€", "£"];
const DISCOUNT_PRESETS = ["10", "15", "20", "25", "30", "50", "70"];

export default function DiscountCalculator() {
  const [currency, setCurrency] = useState("$");
  const [originalPrice, setOriginalPrice] = useState("100");
  const [discountPercentage, setDiscountPercentage] = useState("20");
  const [taxPercentage, setTaxPercentage] = useState("0");
  const [result, setResult] = useState(() =>
    calculateDiscount(100, 20, 0)
  );

  const calculate = () => {
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercentage);
    const tax = taxPercentage.trim() ? Number(taxPercentage) : 0;
    setResult(null);

    if (isNaN(price) || price <= 0) {
      toast.error("Please enter a valid original price");
      return;
    }
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      toast.error("Discount must be between 0 and 100%.");
      return;
    }

    const res = calculateDiscount(price, discount, tax);
    if (!res) {
      toast.error("Calculation error. Please verify input amounts.");
      return;
    }

    setResult(res);
    toast.success("Discount calculated!");
  };

  const handleReset = () => {
    setOriginalPrice("");
    setDiscountPercentage("");
    setTaxPercentage("0");
    setResult(null);
    toast.info("Calculator reset");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {/* Currency selection */}
          <div className="flex items-center justify-between bg-slate-50 p-2 rounded-2xl border border-slate-100">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 ml-2">
              Currency
            </span>
            <div className="flex gap-1">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`w-9 h-9 rounded-xl font-black text-sm transition-all ${
                    currency === c
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-200"
                  }`}
                  aria-label={`Select currency ${c}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Original List Price
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black text-lg">
                {currency}
              </span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="100.00"
                className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          {/* Discount presets */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Discount (%)
            </label>
            <div className="flex flex-wrap gap-2">
              {DISCOUNT_PRESETS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDiscountPercentage(d)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all border ${
                    discountPercentage === d
                      ? "bg-primary border-primary text-white"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {d}% off
                </button>
              ))}
            </div>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={discountPercentage}
              onChange={(e) => setDiscountPercentage(e.target.value)}
              placeholder="e.g. 20"
              className="w-full h-12 px-6 rounded-xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold text-sm"
            />
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Sales Tax / VAT (%) (Optional)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={taxPercentage}
              onChange={(e) => setTaxPercentage(e.target.value)}
              placeholder="0"
              className="w-full h-12 px-6 rounded-xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold text-sm"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={calculate}
              className="btn-primary flex-1 h-14 rounded-2xl"
            >
              Calculate Savings
            </button>
            <button
              onClick={handleReset}
              className="px-6 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl space-y-6 animate-fade-in">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 px-2">
                <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">
                  Total Discount Savings
                </span>
                <span className="text-2xl font-black text-emerald-600">
                  {currency}{result.formattedSavings}
                </span>
              </div>
              {result.taxAmount > 0 && (
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 px-2">
                  <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">
                    Tax Added ({taxPercentage}%)
                  </span>
                  <span className="text-xl font-black text-rose-500">
                    + {currency}{result.formattedTaxAmount}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center px-2">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">
                  Final Payable Price
                </span>
                <span className="text-4xl font-black text-slate-950 tabular-nums">
                  {currency}{result.formattedFinalPrice}
                </span>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `Original: ${currency}${originalPrice} | Discount: ${discountPercentage}% (Save ${currency}${result.formattedSavings}) | Final Price: ${currency}${result.formattedFinalPrice}`
                    );
                    toast.success("Discount summary copied!");
                  }}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
                >
                  <Icons.copy className="w-3.5 h-3.5" />
                  Copy Breakdown
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8">
              Enter price and discount to see your exact savings and final price.
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.tag className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Smart Shopping Tip</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Always check whether taxes or checkout fees apply before or after discounts. This calculator computes pre-tax discount deductions with accurate 2-decimal rounding.
        </p>
      </div>
    </div>
  );
}
