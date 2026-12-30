"use client";

import { useState } from "react";
import { Icons } from "@/lib/icons";
const groupIcons = {Tools:Icons.tool, PDF:Icons.fileText, Privacy:Icons.shield, Journal:Icons.bookOpen};

const questions = [
  ["Tools", "Do I need an account to use the browser tools?", "No. Open a browser tool and use it directly. Account and Studio features are a separate part of the site."],
  ["Tools", "How do I report a wrong result?", "Tell us the tool, the expected result, what happened, and your browser. Use made-up inputs when reporting a bug."],
  ["PDF", "How do I turn pictures into a PDF?", "Open Images to PDF, choose JPG, PNG or WebP files, arrange the pages, then create and download the PDF. The tool shows its limits alongside the file picker."],
  ["PDF", "Can I change the order before merging PDFs?", "Yes. Add the files, use the file list to put them in the right order, then download the merged PDF."],
  ["Privacy", "Are the PDF files I select uploaded?", "The Merge PDF, Images to PDF, PDF to JPG and Split PDF tools process the selected files in your browser. A separate support message or account action can send information to the server."],
  ["Privacy", "Where is my resume draft saved?", "If you choose Save draft, the Resume Builder saves that draft in this browser. Use Clear saved draft on a shared device. Downloaded files remain in your downloads."],
  ["Journal", "How do I request a correction?", "Send the article link, the statement in question, and a source if you have one. Do not send private information or documents."],
];

export default function FAQClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const results = questions.filter(([group, question, answer]) =>
    (category === "All" || category === group) &&
    `${question} ${answer}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="mf-help-workspace" aria-label="Support topics">
      <div className="mf-help-controls">
        <label>Search help<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try “PDF” or “resume”" /></label>
        <label>Topic<select value={category} onChange={event => setCategory(event.target.value)}>{["All", "Tools", "PDF", "Privacy", "Journal"].map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      <p role="status" className="mf-faq-count">{results.length} {results.length===1?"answer":"answers"} available</p>
      {!results.length ? <p role="status">No questions match. Try a different keyword or contact us.</p> : (
        <div className="mf-help-results">
          {results.map(([group, question, answer]) => <details key={question}><summary><span className="mf-faq-question">{(() => { const Icon=groupIcons[group as keyof typeof groupIcons] || Icons.info; return <Icon size={19} aria-hidden="true"/>; })()}{question}</span><Icons.chevronDown size={18} className="mf-faq-chevron" aria-hidden="true"/></summary><p>{answer}</p><span className="mf-icon-label">{(() => { const Icon = groupIcons[group as keyof typeof groupIcons] || Icons.info; return <Icon size={14} aria-hidden="true"/>; })()}{group}</span></details>)}
        </div>
      )}
    </section>
  );
}
