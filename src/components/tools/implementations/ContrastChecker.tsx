"use client";
import { useState } from "react";
import { contrastRatio, normalizeOpaqueHex } from "@/lib/tool-calculations";
export default function ContrastChecker(){
  const [fg,setFg]=useState("#1644A6"),[bg,setBg]=useState("#FFFFFF");
  const ratio=contrastRatio(fg,bg), a=normalizeOpaqueHex(fg), b=normalizeOpaqueHex(bg);
  return <div className="space-y-5">
    <div className="grid sm:grid-cols-2 gap-4">{([{label:"Text color",value:fg,set:setFg,valid:a},{label:"Background color",value:bg,set:setBg,valid:b}]).map(item=><label key={item.label} className="block font-semibold">{item.label}<div className="flex items-center gap-3 mt-2"><input type="color" aria-label={item.label+" picker"} value={item.valid??"#000000"} onChange={e=>item.set(e.target.value)} className="w-14 h-12 rounded-xl"/><input aria-label={item.label} aria-invalid={!item.valid} value={item.value} onChange={e=>item.set(e.target.value)} className="w-full border rounded-xl p-3 font-mono" placeholder="#123ABC"/></div></label>)}</div>
    {ratio===null ? <p role="alert" className="tool-error p-3">Use valid 3 or 6-digit opaque HEX colors.</p>:
      <><div className="rounded-3xl p-8 border" style={{backgroundColor:b!,color:a!}}><p className="text-3xl font-bold">Readable design.</p><p>Preview normal text on your selected background.</p></div>
      <div className="rounded-2xl border p-5" aria-live="polite"><p className="text-sm font-semibold">Contrast ratio</p><p className="text-4xl font-bold tabular-nums">{ratio.toFixed(3)} : 1</p><div className="grid sm:grid-cols-2 gap-2 mt-4">{[["AA normal text",4.5],["AA large text",3],["AAA normal text",7],["AAA large text",4.5]].map(([label,minimum])=><div key={label} className="border rounded-xl p-3"><strong>{label}</strong><p>{ratio>=Number(minimum)?"Pass":"Fail"} · {minimum}:1 required</p></div>)}</div></div></>}
    <button className="edition-button" onClick={()=>{setFg(bg);setBg(fg);}}>Swap colors</button>
    <p className="text-sm">Checks opaque sRGB colors only, not gradients, images, opacity or overall page accessibility. Large text is at least 18pt regular or 14pt bold. <a className="underline" href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum" target="_blank" rel="noreferrer">WCAG guidance</a></p>
  </div>;
}
