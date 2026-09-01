"use client";

import { useState, useMemo } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");

  const results = useMemo(() => {
    if (!birthDate) return null;

    const birth = new Date(birthDate);
    const now = new Date();

    if (isNaN(birth.getTime())) return null;

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += lastMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (years * 12) + months;

    // Next Birthday
    const nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < now) nextBday.setFullYear(now.getFullYear() + 1);
    const daysToBday = Math.ceil((nextBday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    // Zodiac
    const getZodiac = (date: Date) => {
      const m = date.getMonth() + 1;
      const d = date.getDate();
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
  }, [birthDate]);

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="max-w-xl mx-auto space-y-8">
        <div className="space-y-4">
          <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Select Date of Birth</label>
          <div className="relative">
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full h-16 px-8 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-xl text-slate-900"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-primary">
              <Icons.calendar className="w-6 h-6" />
            </div>
          </div>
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
