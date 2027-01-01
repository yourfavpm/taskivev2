/**
 * TASK-004 baseline: Lighthouse scores plus Core Web Vitals proxies for the
 * representative pages, and a console-error sweep across every route.
 */
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4180';
const LH_PAGES = ['/', '/services', '/case-studies', '/case-studies/skeduley', '/start-engagement'];
const ALL_PAGES = [...LH_PAGES, '/cookie-policy', '/privacy-policy', '/terms-of-service', '/no-such-page'];

const chrome = await chromeLauncher.launch({
  chromePath: '/usr/bin/google-chrome',
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
});

const rows = [];
for (const path of LH_PAGES) {
  for (const formFactor of ['mobile', 'desktop']) {
    const res = await lighthouse(BASE + path, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      formFactor,
      screenEmulation:
        formFactor === 'desktop'
          ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
          : undefined,
      throttling: formFactor === 'desktop' ? { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } : undefined,
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    const c = res.lhr.categories;
    const a = res.lhr.audits;
    rows.push({
      path,
      formFactor,
      perf: Math.round(c.performance.score * 100),
      a11y: Math.round(c.accessibility.score * 100),
      bp: Math.round(c['best-practices'].score * 100),
      seo: Math.round(c.seo.score * 100),
      lcp: a['largest-contentful-paint'].numericValue,
      cls: a['cumulative-layout-shift'].numericValue,
      tbt: a['total-blocking-time'].numericValue,
      fcp: a['first-contentful-paint'].numericValue,
      bytes: a['total-byte-weight'].numericValue,
      a11yFails: Object.values(a)
        .filter((x) => x.score !== null && x.score < 1 && res.lhr.categories.accessibility.auditRefs.some((r) => r.id === x.id))
        .map((x) => x.id),
      seoFails: Object.values(a)
        .filter((x) => x.score !== null && x.score < 1 && res.lhr.categories.seo.auditRefs.some((r) => r.id === x.id))
        .map((x) => x.id),
    });
    process.stderr.write(`lh ${formFactor} ${path} ok\n`);
  }
}
await chrome.kill();

// Console errors and page-level checks across every route.
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const pageChecks = [];
for (const path of ALL_PAGES) {
  const page = await browser.newPage();
  const msgs = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') msgs.push(`${m.type()}: ${m.text().slice(0, 160)}`); });
  page.on('pageerror', (e) => msgs.push(`pageerror: ${String(e).slice(0, 160)}`));
  page.on('requestfailed', (r) => msgs.push(`requestfailed: ${r.url().slice(0, 120)}`));
  await page.setViewport({ width: 1440, height: 900 });
  const resp = await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 45000 });
  const info = await page.evaluate(() => ({
    h1: Array.from(document.querySelectorAll('h1')).map((h) => h.textContent.trim().slice(0, 70)),
    headingOrder: Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) => Number(h.tagName[1])),
    imgsNoAlt: Array.from(document.querySelectorAll('img')).filter((i) => !i.hasAttribute('alt')).length,
    imgCount: document.querySelectorAll('img').length,
    hrefHash: Array.from(document.querySelectorAll('a[href="#"]')).length,
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.content?.length ?? 0,
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    hiddenReveal: Array.from(document.querySelectorAll('.reveal')).filter((e) => getComputedStyle(e).opacity === '0').length,
    revealTotal: document.querySelectorAll('.reveal').length,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }));
  // Mobile overflow check
  await page.setViewport({ width: 360, height: 780 });
  await new Promise((r) => setTimeout(r, 400));
  const mob = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    scrollW: document.documentElement.scrollWidth,
  }));
  pageChecks.push({ path, status: resp.status(), ...info, mobileOverflow: mob.overflowX, mobileScrollW: mob.scrollW, console: msgs });
  await page.close();
}
await browser.close();

fs.writeFileSync('/tmp/baseline.json', JSON.stringify({ rows, pageChecks }, null, 2));
console.log('written /tmp/baseline.json');
