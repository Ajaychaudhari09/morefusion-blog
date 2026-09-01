"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import {
  calculateBmi,
  imperialToMetric,
  type BmiResult,
  type BmiUnitSystem,
} from "@/lib/tool-calculations";

export default function BmiCalculator() {
  const [unitSystem, setUnitSystem] = useState<BmiUnitSystem>("metric");

  // Metric fields
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");

  // Imperial fields
  const [weightLbs, setWeightLbs] = useState("154");
  const [heightFeet, setHeightFeet] = useState("5");
  const [heightInches, setHeightInches] = useState("9");

  const [result, setResult] = useState<BmiResult | null>(() =>
    calculateBmi(70, 175)
  );

  const compute = () => {
    let w = 0;
    let h = 0;

    if (unitSystem === "metric") {
      w = parseFloat(weightKg);
      h = parseFloat(heightCm);
      if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
        toast.error("Please enter valid positive numbers for weight (kg) and height (cm).");
        return;
      }
    } else {
      const lbs = parseFloat(weightLbs);
      const ft = parseFloat(heightFeet);
      const inch = parseFloat(heightInches || "0");
      if (isNaN(lbs) || isNaN(ft) || lbs <= 0 || (ft <= 0 && inch <= 0)) {
        toast.error("Please enter valid imperial values (lbs, feet, inches).");
        return;
      }
      const converted = imperialToMetric(lbs, ft, inch);
      if (!converted) {
        toast.error("Invalid measurements.");
        return;
      }
      w = converted.weightKg;
      h = converted.heightCm;
    }

    const res = calculateBmi(w, h);
    if (!res) {
      toast.error("Calculations out of range. Please enter realistic measurements.");
      return;
    }

    setResult(res);
    toast.success("BMI Calculated!");
  };

  const handleReset = () => {
    setWeightKg("");
    setHeightCm("");
    setWeightLbs("");
    setHeightFeet("");
    setHeightInches("");
    setResult(null);
    toast.info("Cleared inputs");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {/* Unit System Toggle */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => setUnitSystem("metric")}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                unitSystem === "metric"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Metric (kg, cm)
            </button>
            <button
              onClick={() => setUnitSystem("imperial")}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                unitSystem === "imperial"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Imperial (lbs, ft, in)
            </button>
          </div>

          {unitSystem === "metric" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  min="1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="e.g. 70"
                  className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  min="1"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  placeholder="e.g. 175"
                  className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                  Weight (lbs)
                </label>
                <input
                  type="number"
                  min="1"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(e.target.value)}
                  placeholder="e.g. 154"
                  className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                    Feet (ft)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(e.target.value)}
                    placeholder="5"
                    className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                    Inches (in)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="11"
                    value={heightInches}
                    onChange={(e) => setHeightInches(e.target.value)}
                    placeholder="9"
                    className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-2">
            <button
              onClick={compute}
              className="btn-primary h-14 px-10 rounded-2xl grow"
            >
              Calculate BMI
            </button>
            <button
              onClick={handleReset}
              className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          {result ? (
            <div className="text-center p-10 rounded-[3rem] bg-white border-2 border-slate-100 shadow-xl w-full space-y-4 animate-fade-in">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Body Mass Index
              </div>
              <div className={`text-7xl font-black tracking-tighter ${result.colorClass}`}>
                {result.bmi}
              </div>
              <div className={`text-xl font-black uppercase tracking-widest ${result.colorClass}`}>
                {result.category}
              </div>
              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium">
                Ideal healthy weight range for this height:{" "}
                <span className="font-bold text-slate-900">
                  {result.healthyWeightMinKg} kg – {result.healthyWeightMaxKg} kg
                </span>
                {unitSystem === "imperial" && (
                  <span className="text-slate-400 ml-1">
                    ({(result.healthyWeightMinKg * 2.20462).toFixed(0)} –{" "}
                    {(result.healthyWeightMaxKg * 2.20462).toFixed(0)} lbs)
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 w-full text-slate-400 space-y-2">
              <Icons.activity className="w-12 h-12 mx-auto opacity-30" />
              <p className="font-bold text-sm">Enter height &amp; weight to calculate your BMI</p>
            </div>
          )}
        </div>
      </div>

      {/* Categories Reference */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Underweight", range: "< 18.5", color: "bg-blue-50 border-blue-200 text-blue-700" },
          { label: "Normal", range: "18.5 – 24.9", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
          { label: "Overweight", range: "25.0 – 29.9", color: "bg-amber-50 border-amber-200 text-amber-700" },
          { label: "Obese", range: "≥ 30.0", color: "bg-rose-50 border-rose-200 text-rose-700" },
        ].map((item) => (
          <div key={item.label} className={`p-6 rounded-3xl border ${item.color} text-center shadow-xs`}>
            <div className="text-xs font-black uppercase tracking-widest mb-1">{item.label}</div>
            <div className="text-lg font-black tracking-tight">{item.range}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
