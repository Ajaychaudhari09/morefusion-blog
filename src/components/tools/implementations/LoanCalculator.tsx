"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [termType, setTermType] = useState<"years" | "months">("years");
  const [result, setResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
  } | null>(null);

  const calculateEmi = () => {
    const p = parseFloat(loanAmount);
    const r = parseFloat(interestRate) / (12 * 100);
    const n = termType === "years" ? parseFloat(loanTerm) * 12 : parseFloat(loanTerm);

    if (isNaN(p) || isNaN(r) || isNaN(n) || n === 0) {
      toast.error("Please enter valid loan details");
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    setResult({
      emi: parseFloat(emi.toFixed(2)),
      totalInterest: parseFloat(totalInterest.toFixed(2)),
      totalPayment: parseFloat(totalPayment.toFixed(2)),
    });
    toast.success("EMI Calculated!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Loan Amount
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
              <input
                type="number"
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
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="7.5"
                step="0.1"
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
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                  placeholder="5"
                  className="w-full h-14 px-6 rounded-l-2xl border-2 border-r-0 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                />
                <select
                  value={termType}
                  onChange={(e) => setTermType(e.target.value as any)}
                  className="h-14 px-4 rounded-r-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-xs uppercase"
                >
                  <option value="years">Yr</option>
                  <option value="months">Mo</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={calculateEmi}
            className="btn-primary w-full h-14 rounded-2xl"
          >
            Calculate EMI
          </button>
        </div>

        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl space-y-6">
              <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-3xl border border-slate-100 mb-2">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Monthly EMI</span>
                <span className="text-5xl font-black text-primary">${result.emi}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-50 px-2">
                <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">Total Interest</span>
                <span className="text-xl font-black text-slate-900">${result.totalInterest}</span>
              </div>
              <div className="flex justify-between items-center px-2">
                <span className="text-slate-900 font-black uppercase text-sm tracking-widest">Total Repayment</span>
                <span className="text-2xl font-black text-slate-900">${result.totalPayment}</span>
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
        <h3 className="text-lg font-bold mb-2">Financial Planning</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Use this EMI calculator to plan your loans better. A shorter tenure reduces total interest paid, while a longer tenure reduces the monthly burden.
        </p>
      </div>
    </div>
  );
}
