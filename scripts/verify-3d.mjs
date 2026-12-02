import { chromium } from "playwright";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "../screenshots/verify-3d-v2");
fs.mkdirSync(OUT_DIR, { recursive: true });

const distDir = path.join(__dirname, "../dist/client");
const app = express();
app.use(express.static(distDir));
app.use((_req, res) => res.sendFile(path.join(distDir, "index.html")));

const server = await new Promise((resolve) => {
  const s = app.listen(4181, () => resolve(s));
});

const errors = [];
const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl"],
});

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("http://localhost:4181", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);

  const canvasCount = await page.locator("canvas").count();
  console.log("WebGL canvas count:", canvasCount);

  await page.screenshot({ path: path.join(OUT_DIR, "hero-glsl-1440.png"), timeout: 60000 });
  await page.evaluate(() => window.scrollTo({ top: 920, behavior: "instant" }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT_DIR, "partner-index-1440.png"), timeout: 60000 });

  await ctx.close();

  const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mPage = await mCtx.newPage();
  await mPage.goto("http://localhost:4181", { waitUntil: "domcontentloaded" });
  await mPage.waitForTimeout(1600);
  await mPage.screenshot({ path: path.join(OUT_DIR, "hero-glsl-390.png"), timeout: 60000 });
  await mCtx.close();

  console.log("Errors:", errors.length ? errors : "NONE");
} finally {
  await browser.close();
  server.closeAllConnections?.();
  server.close();
}
