"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";

const UNITS = {
  length: {
    meters: 1,
    kilometers: 0.001,
    centimeters: 100,
    miles: 0.000621371,
    feet: 3.28084,
    inches: 39.3701
  },
  weight: {
    kilograms: 1,
    grams: 1000,
    pounds: 2.20462,
    ounces: 35.274
  },
  temperature: {
    celsius: "C",
    fahrenheit: "F",
    kelvin: "K"
  }
};

export default function UnitConverter() {
  const [category, setCategory] = useState<keyof typeof UNITS>("length");
  const [value, setValue] = useState<string>("1");
  const [fromUnit, setFromUnit] = useState("meters");
  const [toUnit, setToUnit] = useState("kilometers");

  const convert = () => {
    const num = parseFloat(value);
    if (isNaN(num)) return 0;

    if (category === "temperature") {
      let celsius = num;
      if (fromUnit === "fahrenheit") celsius = (num - 32) * 5/9;
      if (fromUnit === "kelvin") celsius = num - 273.15;

      if (toUnit === "celsius") return celsius;
      if (toUnit === "fahrenheit") return (celsius * 9/5) + 32;
      if (toUnit === "kelvin") return celsius + 273.15;
      return celsius;
    }

    const rates = UNITS[category] as Record<string, number>;
    const inBase = num / rates[fromUnit];
    return inBase * rates[toUnit];
  };

  const result = convert();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4 p-2 bg-slate-100 rounded-[2rem]">
        {Object.keys(UNITS).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat as any);
              const firstUnit = Object.keys(UNITS[cat as keyof typeof UNITS])[0];
              const secondUnit = Object.keys(UNITS[cat as keyof typeof UNITS])[1] || firstUnit;
              setFromUnit(firstUnit);
              setToUnit(secondUnit);
            }}
            className={`flex-1 py-4 px-6 rounded-2xl font-black transition-all capitalize ${
              category === cat ? "bg-white text-primary shadow-xl scale-105" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="p-8 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] space-y-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">From</label>
              <div className="flex gap-4">
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="flex-1 bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 font-black text-2xl outline-hidden focus:border-primary"
                />
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="bg-white border-2 border-slate-100 rounded-2xl px-4 font-bold outline-hidden focus:border-primary"
                >
                  {Object.keys(UNITS[category]).map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-primary">
                <Icons.refresh className="w-6 h-6" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">To</label>
              <div className="flex gap-4">
                <div className="flex-1 bg-white border-2 border-primary/20 rounded-2xl px-6 py-4 font-black text-2xl text-primary">
                  {result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
                </div>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="bg-white border-2 border-slate-100 rounded-2xl px-4 font-bold outline-hidden focus:border-primary"
                >
                  {Object.keys(UNITS[category]).map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-black tracking-tighter">Instant Conversion</h3>
          <p className="text-text-secondary font-medium leading-relaxed">
            Quickly convert between common units used in engineering, science, and everyday life. Our tool uses high-precision conversion factors.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <span className="block text-sm font-bold text-slate-400 mb-2">Category</span>
              <span className="font-black text-primary capitalize">{category}</span>
            </div>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <span className="block text-sm font-bold text-slate-400 mb-2">Precision</span>
              <span className="font-black text-primary">6 Decimals</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
