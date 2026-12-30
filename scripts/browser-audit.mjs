
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.MOREFUSION_PLAYWRIGHT || "playwright");
const base = new URL(process.env.MOREFUSION_QA_URL || "http://localhost:3100");
assert(["127.0.0.1", "localhost"].includes(base.hostname), "Run this audit on a local preview.");
const output = new URL("../../screenshots/", import.meta.url);
mkdirSync(output, { recursive: true });
const root = new URL("../", import.meta.url);
const registry = readFileSync(new URL("src/lib/tools.ts", root), "utf8");
const cases = [...registry.matchAll(/slug:\s*'([^']+)'/g)].map(match => ({
  path: "/tools/" + match[1], canonical: "https://morefusion.in/tools/" + match[1], kind: "tool", expectedStatus: 200
}));

const majors = {
  "/": "home", "/blog": "blog", "/blog/news": "category", "/blog/news/future-of-upi-2026": "article",
  "/tools": "tools", "/tools/percentage-calculator": "tool", "/pdf-tools": "pdf", "/pdf-tools/pdf-to-jpg": "pdf-render",
  "/comics": "comics", "/admin": "admin", "/account": "account", "/search": "search", "/contact": "contact",
  "/about": "about", "/pdf-tools/split-pdf": "pdf-split", "/store": "store", "/privacy": "privacy", "/not-a-real-page": "404",
};
for (const path of [...Object.keys(majors), "/admin/tools", "/admin/catalog", "/admin/activity"]) {
  if (!cases.some((item) => item.path === path)) cases.push({ path, expectedStatus: path === "/not-a-real-page" ? 404 : 200 });
}
cases.sort((a, b) => Number(Boolean(majors[b.path])) - Number(Boolean(majors[a.path])));

const browser = await chromium.launch({ headless: true, channel: process.env.MOREFUSION_CHROME_CHANNEL || "chrome" });
const widths = [1440, 768, 390];
const contexts = await Promise.all(widths.map((width) =>
  browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block", colorScheme: "light" })));
const report = { routes: [], workflows: [] };

for (const context of contexts) {
  await context.route("**/*", (route) => new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
  await context.addInitScript(() => {
    new PerformanceObserver((list) => {
      window.auditLcp = list.getEntries().at(-1)?.startTime ?? null;
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });
}

async function open(page, path) {
  return page.goto(new URL(path, base).href, { waitUntil: "load", timeout: 40000 });
}

await Promise.all(contexts.map(async (context, index) => {
  const page = await context.newPage();
  const width = widths[index];
  let errors = [];
  page.on("pageerror", (error) => { errors.push(error.message); });
  for (const item of cases) {
    if (process.env.MOREFUSION_SMOKE_ONLY === "1" && !majors[item.path]) continue;
    errors = [];
    try {
      if (item.kind === "asset" || item.path === "/sitemap.xml") {
        if (index === 0) {
          const asset = await context.request.get(new URL(item.path, base).href);
          report.routes.push({ ...item, width: null, status: asset.status(), errors: [] });
          await asset.dispose();
        }
        continue;
      }
      const response = await open(page, item.path);
      await page.evaluate(async () => {
        const visible = Array.from(document.images).filter((image) => image.getBoundingClientRect().top < innerHeight);
        await Promise.race([Promise.allSettled(visible.map((image) => image.decode())), new Promise((resolve) => setTimeout(resolve, 1200))]);
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      if (item.path.startsWith("/tools/") && response.status() === 200) {
        await page.locator(".utility-workspace :is(input,button,select,textarea,canvas)").first().waitFor({ timeout: 11000, state: "attached" });
      }
      const dom = await page.evaluate(() => ({
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
        heading: document.querySelector("h1")?.textContent ?? null,
        overflow: document.documentElement.scrollWidth - innerWidth,
        localBrokenImages: Array.from(document.images).filter((image) => image.complete && !image.naturalWidth && image.currentSrc.startsWith(location.origin)).map((image) => image.currentSrc),
        controls: document.querySelectorAll("main :is(input,button,select,textarea,canvas)").length,
        fcpMs: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? null,
        lcpMs: window.auditLcp ?? null,
      }));
      if (majors[item.path]) await page.screenshot({ path: fileURLToPath(new URL("after-" + majors[item.path] + "-" + width + ".png", output)) });
      report.routes.push({ ...item, width, status: response.status(), finalPath: new URL(page.url()).pathname, redirect: response.request().redirectedFrom()?.url() ?? null, ...dom, expectedCanonical: item.canonical ?? null, errors });
    } catch (error) { report.routes.push({ ...item, width, error: error.message, errors }); }
  }
  await page.close();
}));

const page = await contexts[2].newPage();
page.setDefaultTimeout(8000);
await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
async function check(name, run) {
  try { await run(); report.workflows.push({ name, passed: true }); }
  catch (error) { report.workflows.push({ name, passed: false, error: error.message }); }
}

await check("Journal pagination, article bookmark and reload", async () => {
  await open(page, "/blog?page=2");
  assert.match(await page.locator(".edition-pager").innerText(), /Page 2 of/);
  await open(page, "/blog/news/future-of-upi-2026");
  await page.getByRole("button", { name: "Save article" }).click();
  await page.getByRole("button", { name: "Article saved" }).waitFor();
  await open(page, "/blog");
  await page.getByRole("heading", { name: "Saved articles on this device" }).waitFor();
});

await check("Global search and tool type filter", async () => {
  await open(page, "/search");
  await page.getByLabel("Search terms").fill("percentage");
  await page.getByLabel("Content type").selectOption("Tools");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("link", { name: "Percentage Calculator", exact: true }).waitFor();
  assert.equal(new URL(page.url()).searchParams.get("type"), "Tools");
});

await check("Theme persists in mobile navigation", async () => {
  await open(page, "/");
  await page.getByText("Menu", { exact: true }).click();
  await page.getByLabel("Appearance").selectOption("dark");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.screenshot({ path: fileURLToPath(new URL("after-home-dark-390.png", output)) });
});

await check("Percentage calculator updates with input", async () => {
  await open(page, "/tools/percentage-calculator");
  const workspace = page.locator(".utility-workspace");
  const fields = workspace.getByRole("spinbutton");
  await fields.nth(0).fill("25");
  await fields.nth(1).fill("400");
  await workspace.getByText("25% of 400 is 100.00", { exact: true }).first().waitFor();
  await workspace.getByRole("button", { name: /copy/i }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "100");
  await workspace.getByRole("button", { name: "Clear" }).click();
  assert.equal(await fields.nth(0).inputValue(), "");
});

await check("PDF to JPG renders and downloads with external requests blocked", async () => {
  const doc = await PDFDocument.create();
  doc.addPage([150, 100]).drawText("MoreFusion test", { x: 10, y: 40, size: 12 });
  await open(page, "/pdf-tools/pdf-to-jpg");
  await page.locator('input[type="file"]').setInputFiles({ name: "Test.PDF", mimeType: "application/pdf", buffer: Buffer.from(await doc.save()) });
  await page.getByRole("button", { name: "Render PDF Pages" }).click();
  await page.getByText("Rendered Pages (1)").waitFor({ timeout: 15000 });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download Page 1 JPG" }).click(),
  ]);
  const jpg = readFileSync(await download.path());
  assert.equal(jpg.subarray(0, 3).toString("hex"), "ffd8ff");
});


await check("JSON formatting and invalid input", async () => {
  await open(page, "/tools/json-formatter");
  const inputs = page.locator(".utility-workspace textarea");
  await inputs.first().fill('{"title":"MoreFusion","count":2}');
  await page.getByRole("button", { name: "Prettify (2 Sp)" }).click();
  assert.equal(await inputs.nth(1).inputValue(), '{\n  "title": "MoreFusion",\n  "count": 2\n}');
  await inputs.first().fill('{"title":');
  await page.getByRole("button", { name: "Prettify (2 Sp)" }).click();
  await page.getByText("Invalid JSON Structure").waitFor();
});

await check("Merge PDF preserves input page order", async () => {
  const files = await Promise.all([120, 160].map(async (width) => {
    const doc = await PDFDocument.create();
    doc.addPage([width, 100]);
    return { name: width + ".pdf", mimeType: "application/pdf", buffer: Buffer.from(await doc.save()) };
  }));
  await open(page, "/pdf-tools/merge-pdf");
  await page.locator('input[type="file"]').setInputFiles(files);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Merge Documents" }).click()]);
  const merged = await PDFDocument.load(readFileSync(await download.path()));
  assert.deepEqual(merged.getPages().map((entry) => entry.getWidth()), [120, 160]);
});

await check("JPG to PDF creates a downloadable one-page PDF", async () => {
  await open(page, "/pdf-tools/jpg-to-pdf");
  const image = fileURLToPath(new URL("../public/assets/blog/agentic-ai.jpg", import.meta.url));
  await page.locator('input[type="file"]').setInputFiles(image);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Compile PDF" }).click()]);
  const doc = await PDFDocument.load(readFileSync(await download.path()));
  assert.equal(doc.getPageCount(), 1);
});



await check("Base64 encodes UTF-8 text without loss", async () => {
  await open(page, "/tools/base64-tool");
  const workspace = page.locator(".utility-workspace");
  await workspace.locator("textarea").first().fill("日本語 👋");
  await workspace.getByText(Buffer.from("日本語 👋").toString("base64"), { exact: true }).waitFor();
});

await check("SHA-256 matches a known hash", async () => {
  await open(page, "/tools/hasher-tool");
  const workspace = page.locator(".utility-workspace");
  await workspace.locator("textarea").first().fill("abc");
  await workspace.getByText("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", { exact: true }).waitFor();
});

await check("Binary converter rejects invalid base-2 digits", async () => {
  await open(page, "/tools/binary-converter");
  const workspace = page.locator(".utility-workspace");
  const input = workspace.locator('input[type="text"]').first();
  await input.fill("42");
  await workspace.getByText("101010", { exact: true }).waitFor();
  await workspace.getByLabel("Input number system").selectOption("binary");
  await input.fill("102");
  await workspace.getByText("Invalid Input", { exact: true }).waitFor();
});

await check("Markdown preview renders headings and lists", async () => {
  await open(page, "/tools/markdown-previewer");
  const workspace = page.locator(".utility-workspace");
  await workspace.locator("textarea").first().fill("# Audit heading\n\n- Item one\n- Item two");
  await workspace.getByRole("heading", { name: "Audit heading" }).waitFor();
  await workspace.getByText("Item two", { exact: true }).waitFor();
});


await check("Unknown route returns 404", async () => {
  const response = await open(page, "/not-a-real-page");
  assert.equal(response.status(), 404);
  await page.getByRole("heading", { name: "Page not found" }).waitFor();
});

await check("Legacy article redirects once to canonical", async () => {
  const legacy = "/blog/news/india-renewable-energy-milestone-2026";
  const response = await contexts[0].request.get(new URL(legacy, base).href, { maxRedirects: 0 });
  assert.equal(response.status(), 301);
  assert.equal(response.headers().location, "/blog/news/india-renewable-energy-milestone");
});

await check("Unauthenticated private download is denied", async () => {
  const response = await contexts[0].request.get(new URL("/account/download/00000000-0000-4000-8000-000000000001", base).href, { maxRedirects: 0 });
  assert([401, 404, 503].includes(response.status()), "Download returned " + response.status());
});

writeFileSync(process.env.MOREFUSION_QA_REPORT || new URL("../audit/browser-after.json", import.meta.url), JSON.stringify(report, null, 2) + "\n");
await browser.close();
console.log("Checked " + report.routes.length + " route/viewport combinations.");
console.table(report.workflows);
if (report.workflows.some((workflow) => !workflow.passed) || report.routes.some((row) => row.error || row.status !== row.expectedStatus || row.overflow > 1 || row.errors.length)) process.exitCode = 1;
