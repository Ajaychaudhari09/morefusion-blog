"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");
  const [taxPercentage, setTaxPercentage] = useState("0");
  const [result, setResult] = useState<{
    savings: number;
    finalPrice: number;
    taxAmount: number;
  } | null>(null);

  const calculate = () => {
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercentage);
    const tax = parseFloat(taxPercentage) || 0;

    if (isNaN(price) || isNaN(discount)) {
      toast.error("Please enter valid price and discount");
      return;
    }

    const savings = (price * discount) / 100;
    const discountedPrice = price - savings;
    const taxAmount = (discountedPrice * tax) / 100;
    const finalPrice = discountedPrice + taxAmount;

    setResult({
      savings: parseFloat(savings.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      finalPrice: parseFloat(finalPrice.toFixed(2)),
    });
    toast.success("Savings Calculated!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Original Price
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="0.00"
                className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Discount (%)
              </label>
              <input
                type="number"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(e.target.value)}
                placeholder="20"
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Tax (%)
              </label>
              <input
                type="number"
                value={taxPercentage}
                onChange={(e) => setTaxPercentage(e.target.value)}
                placeholder="0"
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          <button
            onClick={calculate}
            className="btn-primary w-full h-14 rounded-2xl"
          >
            Calculate Savings
          </button>
        </div>

        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">You Save</span>
                <span className="text-xl font-black text-emerald-500">${result.savings}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">Tax Amount</span>
                <span className="text-xl font-black text-red-400">+ ${result.taxAmount}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">Final Price</span>
                <span className="text-4xl font-black text-gradient tabular-nums">${result.finalPrice}</span>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8">
              Enter price and discount to see how much you save!
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10 overflow-hidden relative">
        <Icons.tag className="absolute -right-4 -bottom-4 w-32 h-32 text-primary opacity-5" />
        <h3 className="text-lg font-bold text-primary mb-2">Pro Shopping Tip</h3>
        <p className="text-slate-600 text-sm leading-relaxed max-w-xl font-medium">
          Always calculate the final price including taxes to avoid surprises at checkout. This tool helps you see exactly what you'll pay and what you save.
        </p>
      </div>
    </div>
  );
}
