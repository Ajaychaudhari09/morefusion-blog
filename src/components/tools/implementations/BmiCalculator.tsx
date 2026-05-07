"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function BmiCalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; status: string; color: string } | null>(null);

  const calculateBmi = () => {
    if (!weight || !height) {
      toast.error("Please enter both weight and height");
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m

    if (w <= 0 || h <= 0) {
      toast.error("Please enter valid numbers");
      return;
    }

    const bmi = w / (h * h);
    let status = "";
    let color = "";

    if (bmi < 18.5) {
      status = "Underweight";
      color = "text-blue-500";
    } else if (bmi < 25) {
      status = "Normal weight";
      color = "text-emerald-500";
    } else if (bmi < 30) {
      status = "Overweight";
      color = "text-amber-500";
    } else {
      status = "Obese";
      color = "text-rose-500";
    }

    setResult({ bmi: parseFloat(bmi.toFixed(1)), status, color });
    toast.success("BMI Calculated!");
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setResult(null);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
              className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Height (cm)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
              className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
            />
          </div>
          <div className="flex gap-4 pt-2">
            <button
              onClick={calculateBmi}
              className="btn-primary h-14 px-10 rounded-2xl grow"
            >
              Calculate BMI
            </button>
            <button
              onClick={reset}
              className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          {result ? (
            <div className="text-center p-12 rounded-[3rem] bg-white border-2 border-slate-100 shadow-xl w-full animate-fade-in-up">
              <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                Your BMI Result
              </div>
              <div className={`text-7xl font-black mb-4 tracking-tighter ${result.color}`}>
                {result.bmi}
              </div>
              <div className={`text-xl font-bold uppercase tracking-widest ${result.color}`}>
                {result.status}
              </div>
            </div>
          ) : (
            <div className="text-center p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 w-full text-slate-400">
              <Icons.activity className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="font-bold">Enter your details to calculate</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Underweight", range: "< 18.5", color: "bg-blue-100 text-blue-700" },
          { label: "Normal", range: "18.5 - 24.9", color: "bg-emerald-100 text-emerald-700" },
          { label: "Overweight", range: "25 - 29.9", color: "bg-amber-100 text-amber-700" },
          { label: "Obese", range: "≥ 30", color: "bg-rose-100 text-rose-700" },
        ].map((item) => (
          <div key={item.label} className={`p-6 rounded-3xl ${item.color} text-center shadow-sm`}>
            <div className="text-xs font-black uppercase tracking-widest mb-2">{item.label}</div>
            <div className="text-lg font-black tracking-tight">{item.range}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
