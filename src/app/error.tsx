"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import { Icons } from '@/lib/icons';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-32">
      <div className="max-w-2xl w-full text-center space-y-12">
        <div className="relative inline-block">
          <div className="absolute inset-0 liquid-morphism opacity-20 blur-3xl animate-morph" />
          <div className="relative w-32 h-32 liquid-morphism flex items-center justify-center text-white rounded-[3rem] mx-auto animate-float">
            <Icons.alertTriangle className="w-16 h-16" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Something went <span className="text-gradient">wrong</span>.
          </h1>
          <p className="text-xl text-text-secondary font-medium">
            We encountered an unexpected error. Our engineers have been notified.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => reset()}
            className="btn-primary min-w-[200px]"
          >
            Try Again <Icons.refreshCcw className="w-5 h-5" />
          </button>
          <Link href="/" className="btn-premium min-w-[200px]">
            Back to Home <Icons.home className="w-5 h-5" />
          </Link>
        </div>

        <div className="pt-12">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-300">
            Error Digest: {error.digest || 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}
