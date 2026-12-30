"use client";
import { recordReading } from "../../actions";
import styles from "../../comics.module.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Page = { position: number; url: string; width: number; height: number };

export default function Reader({ id, pages, signedIn, savedPosition }: { id: string; signedIn: boolean; savedPosition?: number; pages: Page[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const firstPosition = pages[0]?.position ?? 1;
  const position = useRef(firstPosition);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [width, setWidth] = useState("800");
  const [resume, setResume] = useState<number>();

  useEffect(() => {
    const reader = frame.current;
    const pageImages = panels.current?.querySelectorAll("img[data-position]");
    if (!reader || !pageImages) return;
    setCanFullscreen(document.fullscreenEnabled === true);
    const updateFullscreen = () => setFullscreen(document.fullscreenElement === reader);
    document.addEventListener("fullscreenchange", updateFullscreen);
    const key = `morefusion-reader:${id}`;
    let last = savedPosition ?? firstPosition;
    try { last = Number(localStorage.getItem(key)) || last; } catch { /* Browser storage is optional. */ }
    if (!Array.from(pageImages).some((image) => Number(image.getAttribute("data-position")) === last)) last = firstPosition;
    setResume(last === firstPosition ? undefined : last);
    position.current = firstPosition;
    let moved = false;
    const startReading = () => { moved = true; };
    reader.addEventListener("scroll", startReading, { passive: true });
    window.addEventListener("scroll", startReading, { passive: true });
    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      const nearest = entries.filter((entry) => entry.isIntersecting).sort((a, b) => {
        const middle = window.innerHeight / 2;
        const offset = (entry: IntersectionObserverEntry) => Math.abs(entry.boundingClientRect.top + entry.boundingClientRect.height / 2 - middle);
        return offset(a) - offset(b);
      })[0];
      if (!nearest) return;
      position.current = Number(nearest.target.getAttribute("data-position"));
      if (moved) {
        try { localStorage.setItem(key, String(position.current)); } catch { /* Browser storage is optional. */ }
      }
    }, { rootMargin: "-42% 0px -42% 0px" }) : null;
    pageImages.forEach((image) => observer?.observe(image));
    return () => {
      observer?.disconnect();
      reader.removeEventListener("scroll", startReading);
      window.removeEventListener("scroll", startReading);
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, [id, firstPosition, savedPosition]);

  async function saveReading() {
    setSaving(true);
    const savedPage = position.current;
    try {
      const saved = await recordReading(id, savedPage);
      setMessage(saved ? `Page ${savedPage} saved to your account.` : "Could not save your reading position.");
    } catch {
      setMessage("Could not save your reading position.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === frame.current) await document.exitFullscreen();
      else await frame.current?.requestFullscreen();
    } catch {
      setMessage("Fullscreen is not available in this browser.");
    }
  }

  return <div ref={frame} className={styles.frame}>
    <div className={styles.controls}>
      <label>Reading width
        <select className={styles.control} value={width} onChange={(event) => setWidth(event.target.value)}>
          <option value="560">Narrow</option><option value="800">Standard</option><option value="1000">Wide</option>
        </select>
      </label>
      {resume !== undefined && <a href={`#comic-page-${resume}`} onClick={() => { position.current = resume; }}>Continue at page {resume}</a>}
      {signedIn && <button className={styles.button} type="button" disabled={saving} onClick={saveReading}>
        {saving ? "Saving…" : "Save reading position"}
      </button>}
      {canFullscreen && <button className={styles.button} type="button" aria-pressed={fullscreen} onClick={toggleFullscreen}>
        {fullscreen ? "Exit fullscreen" : "Fullscreen reader"}
      </button>}
      {message && <p role="status">{message}</p>}
    </div>
    <div ref={panels} className={styles.panels} style={{ "--reader-width": `${width}px` } as CSSProperties}>
      {pages.map((page, index) => <img key={page.position} data-position={page.position}
        id={`comic-page-${page.position}`} src={page.url} alt={`Comic page ${page.position}`}
        width={page.width} height={page.height} loading={index === 0 ? "eager" : "lazy"} decoding="async" />)}
    </div>
  </div>;
}
