"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function QrCodeGenerator() {
  const [text, setText] = useState("");
  const [size, setSize] = useState("300");
  const [qrUrl, setQrUrl] = useState("");

  const generateQr = () => {
    if (!text.trim()) {
      toast.error("Please enter some text or a URL");
      return;
    }
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
    setQrUrl(url);
    toast.success("QR Code Generated!");
  };

  const downloadQr = async () => {
    if (!qrUrl) return;
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "qrcode.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("QR Code downloaded!");
    } catch (error) {
      toast.error("Error downloading QR Code");
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Text or URL
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://morefusion.com"
              className="w-full h-32 p-6 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-medium shadow-sm"
            />
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Image Size (px)
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm appearance-none"
            >
              <option value="150">150 x 150</option>
              <option value="300">300 x 300</option>
              <option value="500">500 x 500</option>
              <option value="1000">1000 x 1000</option>
            </select>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={generateQr}
              className="btn-primary h-14 px-10 rounded-2xl grow"
            >
              <Icons.sparkles className="w-5 h-5 mr-2" />
              Generate QR
            </button>
            <button
              onClick={() => { setText(""); setQrUrl(""); }}
              className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          {qrUrl ? (
            <div className="text-center p-8 rounded-[3rem] bg-white border-2 border-slate-100 shadow-xl w-full animate-fade-in-up">
              <div className="bg-slate-50 p-6 rounded-[2rem] mb-6 inline-block border border-slate-100 shadow-inner">
                <img src={qrUrl} alt="QR Code" className="w-full max-w-[250px] aspect-square object-contain mx-auto" />
              </div>
              <button
                onClick={downloadQr}
                className="w-full h-14 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Icons.download className="w-5 h-5" />
                Download PNG
              </button>
            </div>
          ) : (
            <div className="text-center p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 w-full text-slate-400">
              <Icons.qrCode className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="font-bold">Generated QR code will appear here</p>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100">
        <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          QR Code Usage
        </h3>
        <p className="text-blue-800/80 leading-relaxed text-sm">
          Generate high-quality QR codes for URLs, contact information, or plain text. Our tool uses a secure API to generate the image, which you can download for use in print or digital media.
        </p>
      </div>
    </div>
  );
}
