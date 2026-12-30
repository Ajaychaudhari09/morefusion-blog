"use client";
import { useState } from "react";
import CopyButton from "@/components/shared/CopyButton";
import { transformUrlComponent } from "@/lib/tool-calculations";
export default function UrlEncoder() {
  const [source,setSource]=useState("C++ & Python #1");
  const [mode,setMode]=useState<"encode"|"decode">("encode");
  const [form,setForm]=useState(false);
  const result=transformUrlComponent(source,mode,form);
  return <div className="space-y-5">
    <div className="flex flex-wrap gap-3 items-center"><label className="text-sm font-semibold">Operation <select className="border rounded-xl p-3 ml-2" value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="encode">Encode component</option><option value="decode">Decode component</option></select></label>
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={form} onChange={e=>setForm(e.target.checked)}/> Form-style spaces (+)</label>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="url-input" className="font-semibold">Input</label><textarea id="url-input" className="w-full min-h-48 border rounded-2xl p-4 font-mono" maxLength={250000} value={source} onChange={e=>setSource(e.target.value)}/></div>
      <div><div className="flex justify-between items-center"><label htmlFor="url-result" className="font-semibold">Result</label>{result!==null && <CopyButton value={result}/>}</div><textarea id="url-result" className="w-full min-h-48 border rounded-2xl p-4 font-mono" readOnly value={result??""}/></div>
    </div>
    {result===null && <p role="alert" className="tool-error p-3">Invalid percent encoding or Unicode. Check the input.</p>}
    <div className="flex flex-wrap gap-3"><button className="edition-button" onClick={()=>{if(result===null)return;setSource(result);setMode(mode==="encode"?"decode":"encode");}}>Reverse operation</button><button className="edition-button" onClick={()=>setSource("")}>Clear</button></div>
    <p className="text-sm text-slate-500">Encode one URL component, not the entire URL. Form-style decoding treats a plus sign as a space. Nothing is sent to a server by this tool.</p>
  </div>;
}
