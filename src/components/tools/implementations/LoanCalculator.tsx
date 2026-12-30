"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { calculateLoanEmi, type LoanCalculationResult } from "@/lib/tool-calculations";

const CURRENCIES = ["$", "₹", "€", "£"];

export default function LoanCalculator() {
  const [currency, setCurrency] = useState("$");
  const [loanAmount, setLoanAmount] = useState("10000");
  const [interestRate, setInterestRate] = useState("7.5");
  const [loanTerm, setLoanTerm] = useState("5");
  const [termType, setTermType] = useState<"years" | "months">("years");
  const [result, setResult] = useState<LoanCalculationResult | null>(() =>
    calculateLoanEmi({ principal: 10000, annualInterestRate: 7.5, termMonths: 60 })
  );

  const calculateEmi = () => {
    const p = parseFloat(loanAmount);
    const r = parseFloat(interestRate);
    const term = parseFloat(loanTerm);
    setResult(null);

    if (isNaN(p) || p <= 0) {
      toast.error("Please enter a valid loan principal amount");
      return;
    }
    if (isNaN(r) || r < 0) {
      toast.error("Please enter a valid interest rate (0% or higher)");
      return;
    }
    if (isNaN(term) || term <= 0) {
      toast.error("Please enter a valid loan tenure");
      return;
    }

    const n = termType === "years" ? term * 12 : term;
    const res = calculateLoanEmi({
      principal: p,
      annualInterestRate: r,
      termMonths: n,
    });

    if (!res) {
      toast.error("Invalid loan: use a whole number of months (1–1200) and an interest rate between 0% and 1000%.");
      return;
    }

    setResult(res);
    toast.success("EMI Calculated!");
  };

  const handleReset = () => {
    setLoanAmount("");
    setInterestRate("");
    setLoanTerm("");
    setResult(null);
    toast.info("Calculator reset");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Currency Selection */}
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
              Loan Amount
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black text-lg">
                {currency}
              </span>
              <input
                type="number"
                min="1"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="10000"
                className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Interest Rate (%)
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="7.5"
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Loan Term
              </label>
              <div className="flex">
                <input
                  type="number"
                  min="1"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                  placeholder="5"
                  className="w-full h-14 px-6 rounded-l-2xl border-2 border-r-0 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                />
                <select
                  value={termType}
                  onChange={(e) => setTermType(e.target.value as any)}
                  className="h-14 px-4 rounded-r-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-xs uppercase"
                  aria-label="Loan term type"
                >
                  <option value="years">Yr</option>
                  <option value="months">Mo</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={calculateEmi}
              className="btn-primary flex-1 h-14 rounded-2xl"
            >
              Calculate EMI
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
              <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-3xl border border-slate-100 mb-2">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">
                  Monthly EMI
                </span>
                <span className="text-5xl font-black text-primary">
                  {currency}{result.formattedEmi}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-50 px-2">
                <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">
                  Total Interest
                </span>
                <span className="text-xl font-black text-slate-900">
                  {currency}{result.formattedTotalInterest}
                </span>
              </div>
              <div className="flex justify-between items-center px-2">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">
                  Total Repayment
                </span>
                <span className="text-2xl font-black text-slate-900">
                  {currency}{result.formattedTotalPayment}
                </span>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `EMI: ${currency}${result.formattedEmi} | Total Interest: ${currency}${result.formattedTotalInterest} | Total Payment: ${currency}${result.formattedTotalPayment}`
                    );
                    toast.success("Summary copied to clipboard!");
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
              Enter loan details to see your monthly EMI breakdown.
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.calculator className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Financial Planning Note</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Use this EMI calculator to plan your loans with zero guesswork. Calculations account for 0% promotional loans, floating interest rates, and flexible tenure periods.
        </p>
      </div>
    </div>
  );
}
