"use client";

import React from "react";

export default function SplineHero() {
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center relative overflow-hidden bg-white">
      {/* Animated Background Blobs using CSS keyframes defined in globals.css or inline */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none animate-blob-1"
      />

      <div
        className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-primary-dark/5 blur-[150px] pointer-events-none animate-blob-2"
      />

      <div
        className="absolute top-[20%] left-[30%] w-[30%] h-[30%] rounded-full bg-blue-400/10 blur-[100px] pointer-events-none animate-blob-rotate"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/50 to-white pointer-events-none" />

      <style jsx>{`
        @keyframes blob-1 {
          0%, 100% { transform: scale(1) translate(0, 0); }
          33% { transform: scale(1.2) translate(100px, 50px); }
          66% { transform: scale(1.1) translate(-20px, 80px); }
        }
        @keyframes blob-2 {
          0%, 100% { transform: scale(1) translate(0, 0); }
          33% { transform: scale(1.3) translate(-100px, -50px); }
          66% { transform: scale(1.2) translate(40px, -80px); }
        }
        @keyframes blob-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-blob-1 {
          animation: blob-1 20s infinite linear;
        }
        .animate-blob-2 {
          animation: blob-2 25s infinite linear;
        }
        .animate-blob-rotate {
          animation: blob-rotate 40s infinite linear;
        }
      `}</style>
    </div>
  );
}
