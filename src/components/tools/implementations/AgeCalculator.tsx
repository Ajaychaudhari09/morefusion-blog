"use client";

import { useState, useMemo } from "react";
import { Icons } from "@/lib/icons";

function calendarDate(year: number, month: number, day: number) {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  return date;
}

function clampedDate(year: number, month: number, day: number) {
  return calendarDate(year, month, Math.min(day, calendarDate(year, month + 1, 0).getUTCDate()));
}
const DAY = 86400000;

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");
  const local = new Date();
  const todayISO = `${local.getFullYear()}-${String(local.getMonth() + 1).padStart(2, "0")}-${String(local.getDate()).padStart(2, "0")}`;

  const results = useMemo(() => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
    if (!match) return null;
    const [year, month, day] = match.slice(1).map(Number);
    const [currentYear, currentMonth, currentDay] = todayISO.split("-").map(Number);
    const now = calendarDate(currentYear, currentMonth - 1, currentDay);
    const birth = calendarDate(year, month - 1, day);
    if (year < 1 || birth.getUTCFullYear() !== year || birth.getUTCMonth() !== month - 1 ||
        birth.getUTCDate() !== day || birth > now) return null;

    let totalMonths = (currentYear - year) * 12 + currentMonth - month;
    if (clampedDate(year, month - 1 + totalMonths, day) > now) totalMonths--;
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const days = (now.getTime() - clampedDate(year, month - 1 + totalMonths, day).getTime()) / DAY;
    const totalDays = (now.getTime() - birth.getTime()) / DAY;
    const totalWeeks = Math.floor(totalDays / 7);

    let nextBday = clampedDate(currentYear, month - 1, day);
    if (nextBday < now) nextBday = clampedDate(currentYear + 1, month - 1, day);
    const daysToBday = (nextBday.getTime() - now.getTime()) / DAY;

    // Zodiac
    const getZodiac = (date: Date) => {
      const m = date.getUTCMonth() + 1;
      const d = date.getUTCDate();
      if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return { name: "Aries", icon: "♈" };
      if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return { name: "Taurus", icon: "♉" };
      if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return { name: "Gemini", icon: "♊" };
      if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return { name: "Cancer", icon: "♋" };
      if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return { name: "Leo", icon: "♌" };
      if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return { name: "Virgo", icon: "♍" };
      if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return { name: "Libra", icon: "♎" };
      if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return { name: "Scorpio", icon: "♏" };
      if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return { name: "Sagittarius", icon: "♐" };
      if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return { name: "Capricorn", icon: "♑" };
      if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return { name: "Aquarius", icon: "♒" };
      return { name: "Pisces", icon: "♓" };
    };

    return {
      age: { years, months, days },
      totalDays,
      totalWeeks,
      totalMonths,
      daysToBday,
      zodiac: getZodiac(birth)
    };
  }, [birthDate, todayISO]);

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="max-w-xl mx-auto space-y-8">
        <div className="space-y-4">
          <label htmlFor="birth-date" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Select Date of Birth</label>
          <div className="flex gap-3">
            <input
              id="birth-date"
              type="text"
              maxLength={10}
              aria-invalid={!!birthDate && !results}
              aria-describedby="birth-date-help"
              placeholder="YYYY-MM-DD"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="flex-1 h-16 px-6 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-lg text-slate-900"
            />
            <label className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
              <Icons.calendar className="w-6 h-6 text-primary" />
              <input
                type="date"
                max={todayISO}
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
                aria-label="Pick date from calendar"
              />
            </label>
          </div>
          <p id="birth-date-help" className="text-xs text-text-tertiary">Enter YYYY-MM-DD or use the calendar. February 29 birthdays use February 28 in non-leap years.</p>
          {birthDate && !results && <p role="alert" className="tool-error p-3">Enter a real birth date on or before today.</p>}
        </div>

        {!results ? (
          <div className="p-12 text-center skeuomorphism rounded-[2.5rem] animate-fade-in-up">
            <Icons.calendar className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-text-tertiary font-bold">Please select your birth date to see results.</p>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in-up">
            {/* Primary Age Result */}
            <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 font-black">{results.zodiac.icon}</div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-6 block">Current Age</span>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-5xl font-black mb-2">{results.age.years}</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-black mb-2">{results.age.months}</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Months</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-black mb-2">{results.age.days}</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Days</div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 skeuomorphism rounded-4xl">
                <Icons.zap className="w-6 h-6 text-secondary mb-4" />
                <h4 className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">Total Days</h4>
                <div className="text-2xl font-black text-slate-900">{results.totalDays.toLocaleString()}</div>
              </div>
              <div className="p-8 skeuomorphism rounded-4xl">
                <Icons.star className="w-6 h-6 text-yellow-400 mb-4" />
                <h4 className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">Zodiac Sign</h4>
                <div className="text-2xl font-black text-slate-900">{results.zodiac.name}</div>
              </div>
              <div className="p-8 skeuomorphism rounded-4xl">
                <Icons.cake className="w-6 h-6 text-primary mb-4" />
                <h4 className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">Next Birthday</h4>
                <div className="text-2xl font-black text-slate-900">{results.daysToBday} Days</div>
              </div>
              <div className="p-8 skeuomorphism rounded-4xl">
                <Icons.clock className="w-6 h-6 text-blue-400 mb-4" />
                <h4 className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">Total Weeks</h4>
                <div className="text-2xl font-black text-slate-900">{results.totalWeeks.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
