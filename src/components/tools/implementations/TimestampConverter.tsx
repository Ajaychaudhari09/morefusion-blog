"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function TimestampConverter() {
  const [timestamp, setTimestamp] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [currentEpoch, setCurrentEpoch] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const convertToDate = () => {
    if (!timestamp) {
      toast.error("Please enter a timestamp");
      return;
    }
    try {
      const val = parseInt(timestamp);
      // Check if it's in milliseconds or seconds
      const d = new Date(val > 10000000000 ? val : val * 1000);
      if (isNaN(d.getTime())) throw new Error();
      setDateStr(d.toUTCString() + " (UTC)\n" + d.toLocaleString() + " (Local)");
      toast.success("Converted to Date!");
    } catch {
      toast.error("Invalid timestamp");
    }
  };

  const convertToTimestamp = () => {
    try {
      const d = new Date();
      setTimestamp(Math.floor(d.getTime() / 1000).toString());
      toast.success("Set to current timestamp!");
    } catch {
      toast.error("Error getting current time");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-[2.5rem] bg-slate-900 text-slate-100 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Icons.clock className="w-24 h-24" />
          </div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
            Current Unix Epoch
          </h3>
          <div className="text-4xl font-black mb-6 tracking-tighter tabular-nums">
            {currentEpoch}
          </div>
          <button
            onClick={() => {
              setTimestamp(currentEpoch.toString());
              convertToDate();
            }}
            className="text-primary hover:text-white transition-colors font-bold text-sm flex items-center gap-2"
          >
            <Icons.arrowRight className="w-4 h-4" />
            Use Current Time
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Unix Timestamp
            </label>
            <div className="flex gap-4">
              <input
                type="text"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
                placeholder="1714561234"
                className="grow h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
              <button
                onClick={convertToDate}
                className="btn-primary h-14 px-8 rounded-2xl shrink-0"
              >
                Convert
              </button>
            </div>
          </div>

          {dateStr && (
            <div className="space-y-4 animate-fade-in-up">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Readable Date
              </label>
              <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 font-medium text-slate-800 leading-relaxed relative group">
                <div className="whitespace-pre-line">{dateStr}</div>
                <button
                  onClick={() => copyToClipboard(dateStr)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-primary transition-colors"
                >
                  <Icons.copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100">
        <h3 className="text-lg font-bold text-emerald-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          Unix Time
        </h3>
        <p className="text-emerald-800/80 leading-relaxed text-sm">
          Unix time is a system for describing a point in time, defined as the number of seconds that have elapsed since 00:00:00 UTC, Thursday, 1 January 1970.
        </p>
      </div>
    </div>
  );
}
