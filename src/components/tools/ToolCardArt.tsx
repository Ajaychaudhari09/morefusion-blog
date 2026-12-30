// Small, original tool glyphs on a shared 32-unit grid. Closed shapes take
// the translucent face color; open strokes stay readable at mobile sizes.
const glyphs: Record<string, string> = {
  "percentage-calculator": "M9 24 23 8 M10 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z M22 19a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z",
  "age-calculator": "M6 8h20v18H6Z M11 5v6m10-6v6M6 14h20 M12 23v-3m4 3v-5m4 5v-3",
  "json-formatter": "M7 3h13l6 6v20H7Z M20 3v6h6 M14 12h-1v4l-2 2 2 2v4h1m5-12h1v4l2 2-2 2v4h-1",
  "password-generator": "M10 13V9a6 6 0 0 1 12 0v4 M7 13h18v15H7Z M16 19v4",
  "uuid-generator": "M5 6h9v8H5Z M18 6h9v8h-9Z M5 18h9v8H5Z M18 18h9v8h-9Z M8 10h3m10 0h3m-16 12h3m10 0h3",
  "resume-builder": "M7 4h18v24H7Z M13 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 1 0 0-4.4Z M10 18c0-3 6-3 6 0m3-7h3m-3 5h3M10 22h12m-12 3h8",
  "form-builder": "M7 4h18v24H7Z M11 10h2v2h-2Z M11 18h2v2h-2Z M16 11h5m-5 8h5M11 24h10",
  "unit-converter": "M5 10h22m-5-5 5 5-5 5m5 7H5m5-5-5 5 5 5 M14 10V7m4 3V7m-4 15v3m4-3v3",
  "color-converter": "M15 5C8 5 4 10 4 16s5 11 12 11c3 0 3-2 2-4s0-3 2-3h3c3 0 5-2 5-5 0-6-6-10-13-10Z M9 14h.2m3.8-4h.2m4.8-1h.2m4.8 4h.2",
  "base64-tool": "M12 5 4 9v14l8 4h8l8-4V9l-8-4Z M4 9l12 6 12-6m-12 6v12m-3-18 5 2",
  "qr-code-generator": "M5 5h8v8H5Z M19 5h8v8h-8Z M5 19h8v8H5Z M19 19h3v3h-3Z M25 19h2v4m-2 4h2m-8 0h2 M9 9h.1m13.9 0h.1m-14.1 14h.1",
  "lorem-ipsum-generator": "M5 11V6h22v5m-11-5v20m-5 0h10 M5 20h3m16 0h3",
  "sql-formatter": "M5 9c0-5 22-5 22 0s-22 5-22 0Z M5 9v14c0 5 22 5 22 0V9 M5 16c0 5 22 5 22 0",
  "word-counter": "M5 6h22v20H5Z M9 11h8m-8 5h6m-6 5h7m4-7v8m3-8v8m-4-5h6m-6 3h6",
  "bmi-calculator": "M6 5h20l3 22H3Z M10 12a7 7 0 0 1 12 0l-3 4h-6Z M16 15l2-4",
  "discount-calculator": "M5 7h11l12 12-9 9L5 14Z M10 11h.2m4 10 6-6m-6 1h.2m5 5h.2",
  "gst-calculator": "M7 4h18v24l-3-2-3 2-3-2-3 2-3-2-3 2Z M11 9h10m-10 4h6m-6 9 10-6m-10 1h.2m9.8 5h.2",
  "jwt-debugger": "M5 13h7l4 3-4 3H5l-2-3Z M20 13h7l2 3-2 3h-7l-4-3Z M16 5v3m0 16v3m-6-22 2 3m8 16 2 3m0-22-2 3m-8 16-2 3",
  "markdown-previewer": "M4 7h24v18H4Z M8 20v-8l4 4 4-4v8m7-8v8m-3-3 3 3 3-3",
  "case-converter": "M4 23 10 9l6 14m-10-4h8 M26 17a4 4 0 1 0 0 5m0-7v8 M17 6h8m-2-2 2 2-2 2",
  "binary-converter": "M6 5h20v22H6Z M11 9h3v5h-3Z M21 9v5m-8 4v5m6-5h3v5h-3Z",
  "timestamp-converter": "M16 4a12 12 0 1 0 0 24 12 12 0 1 0 0-24Z M16 9v7l4 3 M7 16h2m14 0h2",
  "shadow-generator": "M12 12h14v14H12Z M5 5h14v14H5Z",
  "gradient-generator": "M4 8h24v16H4Z M8 19 14 8m-2 16 9-16m-3 16 9-16m-3 16 4-7",
  "hasher-tool": "M6 11h20M5 21h20M14 5 9 27m14-22-5 22",
  "resume-analyzer": "M6 4h16v13m-5 11H6V4 M10 10h8m-8 5h5m-5 5h3 M22 16a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z m3.5 8.5 4 4",
  "cover-letter-generator": "M10 15V4h13v11 M5 12v15h22V12l-11 8Z M14 8h5m-5 4h5 M5 27l7-8m15 8-7-8",
  "linkedin-bio-generator": "M5 5h22v18H14l-5 4v-4H5Z M13 9a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z M9 19c0-4 8-4 8 0m3-7h3m-3 4h3",
  "loan-calculator": "M4 11 16 4l12 7Z M6 25h20m-22 3h24m-18-4V13m6 11V13m6 11V13",
  "cgpa-calculator": "M3 12l13-7 13 7-13 7Z M8 15v9c4 4 12 4 16 0v-9m5-3v10",
  "time-calculator": "M8 10h16v12H8Z M12 5h8v5m-8 12v5h8v-5 M12 16h8m4-2h3m-3 4h3",
  "url-encoder": "M10 11h-2a5 5 0 0 0 0 10h5m9-10h2a5 5 0 0 1 0 10h-5M11 16h10",
  "contrast-checker": "M16 4a12 12 0 1 0 0 24 12 12 0 1 0 0-24Z M16 4v24m-7-12h.1m13.9 0h.1",
  "notes-app": "M7 4h18v20l-4 4H7Z M21 28v-4h4M11 9h10m-10 5h10m-10 5h6",
};

export default function ToolCardArt({ slug }: { slug: string }) {
  return (
    <span className="mf-tool-art" aria-hidden="true">
      <svg viewBox="0 0 32 32" focusable="false" data-glyph={slug}>
        <path d={glyphs[slug] ?? "M7 7h18v18H7Z M11 16h10m-5-5v10"} />
      </svg>
    </span>
  );
}
