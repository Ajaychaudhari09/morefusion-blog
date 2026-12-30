"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import {
  parseTimestampToDetails,
  parseDateStringToTimestamp,
  type TimestampDetails,
  type TimestampUnit,
} from "@/lib/tool-calculations";

export default function TimestampConverter() {
  const [currentEpoch, setCurrentEpoch] = useState<number>(() =>
    Math.floor(Date.now() / 1000)
  );
  const [activeTab, setActiveTab] = useState<"ts-to-date" | "date-to-ts">("ts-to-date");

  // Tab 1 state
  const [unit, setUnit] = useState<TimestampUnit>("auto");
  const [timestampInput, setTimestampInput] = useState(() =>
    Math.floor(Date.now() / 1000).toString()
  );
  const [tsResult, setTsResult] = useState<TimestampDetails | null>(() =>
    parseTimestampToDetails(Math.floor(Date.now() / 1000))
  );

  // Tab 2 state
  const [dateInput, setDateInput] = useState(() =>
    new Date().toISOString().slice(0, 16)
  );
  const [dateResult, setDateResult] = useState<TimestampDetails | null>(() =>
    parseDateStringToTimestamp(new Date().toISOString())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleConvertTimestamp = (val = timestampInput, chosenUnit = unit) => {
    const res = parseTimestampToDetails(val, chosenUnit);
    if (!res) {
      toast.error("Invalid Unix timestamp. Please enter a valid number.");
      setTsResult(null);
      return;
    }
    setTsResult(res);
    toast.success("Timestamp converted!");
  };

  const handleConvertDate = (val = dateInput) => {
    const res = parseDateStringToTimestamp(val);
    if (!res) {
      toast.error("Invalid date string. Please select or enter a valid date.");
      setDateResult(null);
      return;
    }
    setDateResult(res);
    toast.success("Date converted to Unix timestamp!");
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${label}!`);
  };

  return (
    <div className="space-y-8">
      {/* Live Unix Clock */}
      <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest mb-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Live Epoch Counter (UTC)
          </div>
          <div className="text-4xl sm:text-5xl font-black tracking-tight font-mono text-white tabular-nums">
            {currentEpoch}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setTimestampInput(currentEpoch.toString());
              setUnit("seconds");
              handleConvertTimestamp(currentEpoch.toString(), "seconds");
              setActiveTab("ts-to-date");
            }}
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 transition-colors"
          >
            <Icons.arrowRight className="w-4 h-4 text-primary" />
            Load into Converter
          </button>
          <button
            onClick={() => copyToClipboard(currentEpoch.toString(), "Current Epoch")}
            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Copy Current Epoch"
          >
            <Icons.copy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setActiveTab("ts-to-date")}
          className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
            activeTab === "ts-to-date"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Timestamp → Human Date &amp; Time
        </button>
        <button
          onClick={() => setActiveTab("date-to-ts")}
          className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
            activeTab === "date-to-ts"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Date Picker → Unix Timestamp
        </button>
      </div>

      {/* Tab 1: Timestamp to Date */}
      {activeTab === "ts-to-date" ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Enter Unix timestamp
              </label>
              <div>
                <label className="block text-sm font-semibold mb-1" htmlFor="timestamp-unit">Input unit</label>
                <select id="timestamp-unit" value={unit} onChange={(e) => {setUnit(e.target.value as TimestampUnit); setTsResult(null);}} className="w-full p-3 border rounded-xl">
                  <option value="auto">Auto detect (large values = milliseconds)</option><option value="seconds">Seconds</option><option value="milliseconds">Milliseconds</option>
                </select>
                <p className="text-xs mt-2 text-slate-500">For early or pre-1970 dates, choose the exact unit.</p>
              </div>
              <div className="flex gap-2">
                <input
                  aria-label="Unix timestamp"
                  type="text"
                  value={timestampInput}
                  onChange={(e) => setTimestampInput(e.target.value)}
                  placeholder="e.g. 1735689600"
                  className="grow h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm font-mono"
                />
                <button
                  onClick={() => handleConvertTimestamp()}
                  className="btn-primary h-14 px-6 rounded-2xl shrink-0"
                >
                  Convert
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const nowSec = Math.floor(Date.now() / 1000).toString();
                  setTimestampInput(nowSec);
                  setUnit("seconds");
                  handleConvertTimestamp(nowSec,"seconds");
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Current Seconds (10-digit)
              </button>
              <button
                onClick={() => {
                  const nowMs = Date.now().toString();
                  setTimestampInput(nowMs);
                  setUnit("milliseconds");
                  handleConvertTimestamp(nowMs,"milliseconds");
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Current Milliseconds (13-digit)
              </button>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Parsed Date Formats
            </label>
            {tsResult ? (
              <div className="space-y-3">
                {[
                  { label: "UTC Format", val: tsResult.utcDateString },
                  { label: "Your Local Time", val: tsResult.localDateString },
                  { label: "ISO 8601", val: tsResult.isoString },
                  { label: "Relative Time", val: tsResult.relativeTime },
                  { label: "Epoch Seconds", val: `${tsResult.seconds} s` },
                  { label: "Epoch Milliseconds", val: `${tsResult.milliseconds} ms` },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-between group hover:border-primary/20 transition-all"
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary block">
                        {item.label}
                      </span>
                      <span className="text-sm font-bold text-slate-900 font-mono">
                        {item.val}
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(item.val, item.label)}
                      className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-primary transition-colors"
                      aria-label={`Copy ${item.label}`}
                    >
                      <Icons.copy className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-3xl bg-rose-50 border-2 border-rose-100 text-rose-600 font-bold text-center text-sm">
                Please enter a valid numeric Unix timestamp.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Date to Timestamp */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Select Date &amp; Time
              </label>
              <input
                type="datetime-local"
                value={dateInput}
                onChange={(e) => {
                  setDateInput(e.target.value);
                  handleConvertDate(e.target.value);
                }}
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm font-mono"
              />
            </div>
            <button
              onClick={() => handleConvertDate()}
              className="btn-primary w-full h-14 rounded-2xl"
            >
              Generate Timestamps
            </button>
          </div>

          <div className="md:col-span-7 space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Generated Unix Epochs
            </label>
            {dateResult ? (
              <div className="space-y-3">
                {[
                  { label: "Epoch in Seconds (10-digit)", val: dateResult.seconds.toString() },
                  { label: "Epoch in Milliseconds (13-digit)", val: dateResult.milliseconds.toString() },
                  { label: "UTC Representation", val: dateResult.utcDateString },
                  { label: "ISO 8601 String", val: dateResult.isoString },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-between group hover:border-primary/20 transition-all"
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary block">
                        {item.label}
                      </span>
                      <span className="text-base font-black text-slate-900 font-mono">
                        {item.val}
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(item.val, item.label)}
                      className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-primary transition-colors"
                      aria-label={`Copy ${item.label}`}
                    >
                      <Icons.copy className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-3xl bg-rose-50 border-2 border-rose-100 text-rose-600 font-bold text-center text-sm">
                Please select a valid date.
              </div>
            )}
          </div>
        </div>
      )}

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.clock className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Timezone Precision</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Unix timestamps represent UTC elapsed seconds since January 1, 1970 00:00:00 UTC. Conversions dynamically adapt to both 10-digit second and 13-digit millisecond formats with your local system timezone offset.
        </p>
      </div>
    </div>
  );
}
