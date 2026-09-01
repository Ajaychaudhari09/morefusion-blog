"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

interface UnitCategory {
  name: string;
  units: Record<string, { label: string; toBase: number }>; // base value multiplier
}

const CATEGORIES: Record<string, UnitCategory> = {
  length: {
    name: "Length",
    units: {
      meters: { label: "Meters (m)", toBase: 1 },
      kilometers: { label: "Kilometers (km)", toBase: 1000 },
      centimeters: { label: "Centimeters (cm)", toBase: 0.01 },
      millimeters: { label: "Millimeters (mm)", toBase: 0.001 },
      miles: { label: "Miles (mi)", toBase: 1609.344 },
      feet: { label: "Feet (ft)", toBase: 0.3048 },
      inches: { label: "Inches (in)", toBase: 0.0254 },
      yards: { label: "Yards (yd)", toBase: 0.9144 },
    },
  },
  weight: {
    name: "Weight & Mass",
    units: {
      kilograms: { label: "Kilograms (kg)", toBase: 1 },
      grams: { label: "Grams (g)", toBase: 0.001 },
      milligrams: { label: "Milligrams (mg)", toBase: 0.000001 },
      pounds: { label: "Pounds (lbs)", toBase: 0.45359237 },
      ounces: { label: "Ounces (oz)", toBase: 0.028349523125 },
      metricTons: { label: "Metric Tons (t)", toBase: 1000 },
    },
  },
  temperature: {
    name: "Temperature",
    units: {
      celsius: { label: "Celsius (°C)", toBase: 1 },
      fahrenheit: { label: "Fahrenheit (°F)", toBase: 1 },
      kelvin: { label: "Kelvin (K)", toBase: 1 },
    },
  },
  area: {
    name: "Area",
    units: {
      squareMeters: { label: "Square Meters (m²)", toBase: 1 },
      squareKilometers: { label: "Square Kilometers (km²)", toBase: 1000000 },
      squareFeet: { label: "Square Feet (ft²)", toBase: 0.09290304 },
      acres: { label: "Acres (ac)", toBase: 4046.8564224 },
      hectares: { label: "Hectares (ha)", toBase: 10000 },
    },
  },
  speed: {
    name: "Speed",
    units: {
      mps: { label: "Meters/sec (m/s)", toBase: 1 },
      kph: { label: "Kilometers/hour (km/h)", toBase: 0.277777778 },
      mph: { label: "Miles/hour (mph)", toBase: 0.44704 },
      knots: { label: "Knots (kn)", toBase: 0.514444444 },
    },
  },
  digital: {
    name: "Digital Data",
    units: {
      bytes: { label: "Bytes (B)", toBase: 1 },
      kilobytes: { label: "Kilobytes (KB)", toBase: 1024 },
      megabytes: { label: "Megabytes (MB)", toBase: 1048576 },
      gigabytes: { label: "Gigabytes (GB)", toBase: 1073741824 },
      terabytes: { label: "Terabytes (TB)", toBase: 1099511627776 },
    },
  },
};

export default function UnitConverter() {
  const [category, setCategory] = useState<string>("length");
  const [value, setValue] = useState<string>("1");
  const [fromUnit, setFromUnit] = useState<string>("kilometers");
  const [toUnit, setToUnit] = useState<string>("meters");

  const convert = (): number => {
    const num = parseFloat(value);
    if (isNaN(num)) return 0;

    if (category === "temperature") {
      let celsius = num;
      if (fromUnit === "fahrenheit") celsius = ((num - 32) * 5) / 9;
      if (fromUnit === "kelvin") celsius = num - 273.15;

      if (toUnit === "celsius") return celsius;
      if (toUnit === "fahrenheit") return (celsius * 9) / 5 + 32;
      if (toUnit === "kelvin") return celsius + 273.15;
      return celsius;
    }

    const currentCat = CATEGORIES[category];
    if (!currentCat || !currentCat.units[fromUnit] || !currentCat.units[toUnit]) {
      return 0;
    }

    const inBase = num * currentCat.units[fromUnit].toBase;
    return inBase / currentCat.units[toUnit].toBase;
  };

  const swapUnits = () => {
    const prevFrom = fromUnit;
    setFromUnit(toUnit);
    setToUnit(prevFrom);
    toast.success("Swapped units!");
  };

  const result = convert();
  const formattedResult =
    category === "temperature"
      ? Number(result.toFixed(2)).toString()
      : result.toLocaleString(undefined, { maximumFractionDigits: 8 });

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
        {Object.entries(CATEGORIES).map(([catKey, cat]) => (
          <button
            key={catKey}
            onClick={() => {
              setCategory(catKey);
              const unitKeys = Object.keys(cat.units);
              setFromUnit(unitKeys[0]);
              setToUnit(unitKeys[1] || unitKeys[0]);
            }}
            className={`flex-1 min-w-[110px] py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
              category === catKey
                ? "bg-white text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Converter Card */}
        <div className="p-8 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] space-y-6">
          {/* From */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
              From Unit
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-2xl px-5 py-3.5 font-black text-xl outline-hidden focus:border-primary text-slate-900"
                placeholder="1"
              />
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="bg-white border-2 border-slate-200 rounded-2xl px-4 py-3.5 font-bold text-sm outline-hidden focus:border-primary text-slate-900"
                aria-label="From Unit Selection"
              >
                {Object.entries(CATEGORIES[category].units).map(([key, u]) => (
                  <option key={key} value={key}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Swap Button */}
          <div className="flex justify-center">
            <button
              onClick={swapUnits}
              className="w-12 h-12 bg-white shadow-md hover:shadow-lg border border-slate-200 rounded-full flex items-center justify-center text-primary hover:scale-110 active:scale-95 transition-all cursor-pointer"
              aria-label="Swap from and to units"
            >
              <Icons.refresh className="w-5 h-5" />
            </button>
          </div>

          {/* To */}
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">
                To Unit
              </label>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(formattedResult);
                  toast.success("Result copied to clipboard!");
                }}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <Icons.copy className="w-3.5 h-3.5" /> Copy
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 bg-white border-2 border-primary/30 rounded-2xl px-5 py-3.5 font-black text-xl text-primary break-all">
                {formattedResult}
              </div>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="bg-white border-2 border-slate-200 rounded-2xl px-4 py-3.5 font-bold text-sm outline-hidden focus:border-primary text-slate-900"
                aria-label="To Unit Selection"
              >
                {Object.entries(CATEGORIES[category].units).map(([key, u]) => (
                  <option key={key} value={key}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Live Equation / Reference Side */}
        <div className="space-y-6">
          <div className="p-8 bg-white border-2 border-slate-100 rounded-[2.5rem] shadow-xs space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-primary block">
              Conversion Equation
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
              {value || 0} {CATEGORIES[category].units[fromUnit]?.label.split(" ")[0]} ={" "}
              <span className="text-primary">{formattedResult}</span>{" "}
              {CATEGORIES[category].units[toUnit]?.label.split(" ")[0]}
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed pt-2">
              Based on standardized NIST and SI dimensional base units. Calculations happen instantly in-browser with zero latency.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Active Category
              </span>
              <span className="font-black text-slate-900 text-sm">
                {CATEGORIES[category].name}
              </span>
            </div>
            <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Supported Units
              </span>
              <span className="font-black text-slate-900 text-sm">
                {Object.keys(CATEGORIES[category].units).length} Units
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
