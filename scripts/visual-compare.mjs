/**
 * Playwright Side-by-Side Visual Comparison Harness
 * Compares local Mangudi Masala build (http://localhost:3000) vs Pier88 reference (https://pier88coast.com/)
 * across Desktop (1440x900) and Mobile (375x812) at key scroll checkpoints.
 *
 * Usage:
 *   1. npm run dev (in terminal 1)
 *   2. npx playwright install chromium (first time only)
 *   3. node scripts/visual-compare.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const LOCAL_URL = process.env.LOCAL_URL || "http://localhost:3000";
const REF_URL = process.env.REF_URL || "https://pier88coast.com/";
const OUT_DIR = path.resolve("visual-qa");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812 },
];

const SCROLL_STOPS = [0, 0.15, 0.3, 0.45, 0.65, 0.85];

async function captureSite(browser, label, url, vp) {
  const dir = path.join(OUT_DIR, vp.name, label);
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(1200);

  const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);

  for (let i = 0; i < SCROLL_STOPS.length; i++) {
    const y = Math.round((totalHeight - vp.height) * SCROLL_STOPS[i]);
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(dir, `stop-${i + 1}-${Math.round(SCROLL_STOPS[i] * 100)}pct.png`) });
  }
  await context.close();
  console.log(`Captured ${label} (${vp.name}) -> ${dir}`);
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const vp of VIEWPORTS) {
      await captureSite(browser, "mangudi-masala", LOCAL_URL, vp);
      await captureSite(browser, "pier88-ref", REF_URL, vp);
    }
    console.log(`\nVisual QA screenshots saved in: ${OUT_DIR}`);
  } finally {
    await browser.close();
  }
})();
