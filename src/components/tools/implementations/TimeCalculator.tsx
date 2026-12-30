"use client";

import React, { useState, useMemo } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function TimeCalculator() {
  const [activeTab, setActiveTab] = useState<"difference" | "accumulator">("difference");

  // Tab 1: Start to End Clock Difference
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:30");

  // Tab 2: Accumulator / Arithmetic
  const [hours, setHours] = useState<string>("1");
  const [minutes, setMinutes] = useState<string>("30");
  const [seconds, setSeconds] = useState<string>("0");
  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const [history, setHistory] = useState<{ h: number; m: number; s: number; op: string }[]>([]);

  // Time Difference Calculation
  const timeDifference = useMemo(() => {
    if (!startTime || !endTime) return null;
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);

    if (isNaN(startH) || isNaN(startM) || isNaN(endH) || isNaN(endM)) return null;

    let startTotalMin = startH * 60 + startM;
    let endTotalMin = endH * 60 + endM;

    // Crosses midnight
    if (endTotalMin < startTotalMin) {
      endTotalMin += 24 * 60;
    }

    const diffMin = endTotalMin - startTotalMin;
    const diffH = Math.floor(diffMin / 60);
    const diffM = diffMin % 60;
    const totalDecimalHours = Number((diffMin / 60).toFixed(2));

    return {
      hours: diffH,
      minutes: diffM,
      totalMinutes: diffMin,
      totalDecimalHours,
      formattedText: `${diffH} hour(s) ${diffM} minute(s)`,
    };
  }, [startTime, endTime]);

  // Total Accumulated Time
  const totalAccumulated = useMemo(() => {
    const totalSec = history.reduce((acc, curr) => {
      const s = curr.h * 3600 + curr.m * 60 + curr.s;
      return curr.op === "add" ? acc + s : acc - s;
    }, 0);

    const absSec = Math.abs(totalSec);
    const h = Math.floor(absSec / 3600);
    const m = Math.floor((absSec % 3600) / 60);
    const s = absSec % 60;

    return { h, m, s, totalSec, isNegative: totalSec < 0 };
  }, [history]);

  const addTimeEntry = () => {
    if (![hours, minutes, seconds].every((value) => value === "" || /^\d+$/.test(value))) {
      toast.error("Enter a whole, nonnegative duration.");
      return;
    }
    const [h, m, s] = [hours, minutes, seconds].map(Number);
    if (h > 999999 || m > 59 || s > 59 || history.length >= 1000) {
      toast.error("Use up to 999,999 hours, 59 minutes and 59 seconds per entry, and at most 1,000 entries.");
      return;
    }

    if (h === 0 && m === 0 && s === 0) {
      toast.error("Please enter a non-zero time duration");
      return;
    }

    setHistory((previous) => [...previous, { h, m, s, op: operation }]);
    toast.success(`Entry added (${operation === "add" ? "+" : "-"} ${h}h ${m}m ${s}s)`);
  };

  const clearHistory = () => {
    setHistory([]);
    toast.info("Cleared time calculation history");
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setActiveTab("difference")}
          className={cn(
            "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
            activeTab === "difference"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-900"
          )}
        >
          Time Between Two Clocks (Start → End)
        </button>
        <button
          onClick={() => setActiveTab("accumulator")}
          className={cn(
            "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
            activeTab === "accumulator"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-900"
          )}
        >
          Add / Subtract Durations
        </button>
      </div>

      {activeTab === "difference" ? (
        /* Tab 1: Clock to Clock Difference */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="p-8 bg-slate-50 rounded-4xl border border-slate-100 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-200 focus:border-primary focus:ring-0 bg-white font-mono text-xl font-bold text-slate-900"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-200 focus:border-primary focus:ring-0 bg-white font-mono text-xl font-bold text-slate-900"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setStartTime("09:00");
                  setEndTime("17:00");
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs"
              >
                9 AM – 5 PM (Workday)
              </button>
              <button
                onClick={() => {
                  setStartTime("22:00");
                  setEndTime("06:30");
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs"
              >
                10 PM – 6:30 AM (Overnight)
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {timeDifference ? (
              <div className="p-8 bg-white rounded-4xl border-2 border-slate-100 shadow-xl space-y-6 text-center animate-fade-in">
                <span className="text-xs font-black uppercase tracking-widest text-primary block">
                  Elapsed Time
                </span>
                <div className="text-5xl font-black text-slate-950 tracking-tight">
                  {timeDifference.hours}h {timeDifference.minutes}m
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-left">
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      Total Decimal Hours
                    </span>
                    <span className="text-lg font-black text-slate-900">
                      {timeDifference.totalDecimalHours} hrs
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      Total Minutes
                    </span>
                    <span className="text-lg font-black text-slate-900">
                      {timeDifference.totalMinutes} mins
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${timeDifference.hours} hours and ${timeDifference.minutes} minutes (${timeDifference.totalDecimalHours} hrs)`
                      );
                      toast.success("Time difference copied!");
                    }}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
                  >
                    <Icons.copy className="w-3.5 h-3.5" /> Copy Result
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-4xl bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold text-center text-sm">
                Select start and end times to calculate the elapsed duration.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Duration Accumulator */
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Hours
              </label>
              <input
                type="number"
                min="0"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full h-14 px-4 rounded-2xl bg-white border-2 border-slate-100 font-black text-xl text-slate-900 text-center"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Minutes
              </label>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full h-14 px-4 rounded-2xl bg-white border-2 border-slate-100 font-black text-xl text-slate-900 text-center"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Seconds
              </label>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                className="w-full h-14 px-4 rounded-2xl bg-white border-2 border-slate-100 font-black text-xl text-slate-900 text-center"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex p-1.5 bg-slate-100 rounded-2xl">
              <button
                onClick={() => setOperation("add")}
                className={cn(
                  "px-6 py-2.5 rounded-xl font-bold text-xs transition-all",
                  operation === "add"
                    ? "bg-white text-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                Add (+)
              </button>
              <button
                onClick={() => setOperation("subtract")}
                className={cn(
                  "px-6 py-2.5 rounded-xl font-bold text-xs transition-all",
                  operation === "subtract"
                    ? "bg-white text-secondary shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                Subtract (-)
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={clearHistory}
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-slate-500 hover:text-rose-600 transition-colors"
              >
                Clear History
              </button>
              <button
                onClick={addTimeEntry}
                className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs hover:bg-primary transition-all shadow-md"
              >
                Add to Total
              </button>
            </div>
          </div>

          {/* Result Block */}
          <div className="p-8 bg-slate-900 rounded-4xl text-white shadow-xl text-center space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary block">
              Cumulative Total Duration
            </span>
            <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-white">
              {totalAccumulated.isNegative ? "-" : ""}
              {totalAccumulated.h}h {totalAccumulated.m}m {totalAccumulated.s}s
            </div>
          </div>

          {/* History log */}
          {history.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                Calculation History ({history.length} operations)
              </h4>
              <div className="space-y-2">
                {history.map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black",
                          entry.op === "add"
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary/10 text-secondary"
                        )}
                      >
                        {entry.op === "add" ? "+" : "−"}
                      </span>
                      <span className="font-bold text-slate-800 text-sm font-mono">
                        {entry.h}h {entry.m}m {entry.s}s
                      </span>
                    </div>
                    <button
                      onClick={() => setHistory(history.filter((_, idx) => idx !== i))}
                      className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                      aria-label="Remove entry"
                    >
                      <Icons.trash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
