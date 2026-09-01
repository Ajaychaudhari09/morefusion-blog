import React from 'react';

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-xl z-[100] flex items-center justify-center">
      <div className="relative">
        <div className="w-24 h-24 liquid-morphism animate-morph shadow-2xl shadow-primary/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full animate-ping" />
        </div>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs font-black uppercase tracking-[0.5em] text-primary animate-pulse">
          Fusing Excellence
        </p>
      </div>
    </div>
  );
}
