import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const WIKI_DIR = path.resolve(import.meta.dirname, '..');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const REQUIRED_NURSE = [
  'nurse_alarm_reminder.png',
  'nurse_checkup.png',
  'nurse_emergency.png',
  'nurse_idle.png',
  'nurse_listening.png',
  'nurse_medicine.png',
  'nurse_peek.png',
  'nurse_peek_bar.png',
  'nurse_praise.png',
  'nurse_thinking.png',
  'nurse_welcome.png'
];

const REQUIRED_ADMIN = [
  '01-login.png',
  '02-dashboard.png',
  '03-accounts.png',
  '04-elders.png',
  '05-elder-detail.png',
  '06-iot-center.png',
  '07-alerts.png',
  '08-audit-privacy.png',
  '09-simulator-lab.png'
];

function killTree(pid) {
  if (!pid) return;
  try {
    spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore' });
  } catch {
    // ignore
  }
}

async function waitForUrl(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  // 1. Check all static image assets exist
  const pubImg = path.join(WIKI_DIR, 'docs', 'public', 'images');
  if (!fs.existsSync(path.join(pubImg, 'logo.png'))) {
    throw new Error('Missing logo.png');
  }
  for (const f of REQUIRED_NURSE) {
    if (!fs.existsSync(path.join(pubImg, 'nurse', f))) {
      throw new Error(`Missing nurse image: ${f}`);
    }
  }
  for (const f of REQUIRED_ADMIN) {
    if (!fs.existsSync(path.join(pubImg, 'admin', f))) {
      throw new Error(`Missing admin image: ${f}`);
    }
  }
  console.log('All 21 required image assets verified.');

  // 2. Start VitePress preview
  const previewProc = spawn(
    process.execPath,
    [path.join(WIKI_DIR, 'node_modules', 'vitepress', 'bin', 'vitepress.js'), 'preview', 'docs', '--host', '127.0.0.1', '--port', '4173'],
    { cwd: WIKI_DIR, stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let browser;
  try {
    await waitForUrl('http://127.0.0.1:4173/', 30000);

    browser = await chromium.launch({
      executablePath: EDGE_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu']
    });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const errors = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    const routes = [
      '/',
      '/business/overview.html',
      '/business/workflows.html',
      '/products/showcase.html',
      '/tech/moats.html',
      '/tech/stack.html',
      '/roadmap/phase2.html'
    ];

    for (const r of routes) {
      await page.goto(`http://127.0.0.1:4173${r}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);

      // Force eager load check on all images on the page
      const brokenImgs = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        for (const img of imgs) {
          img.scrollIntoView();
          img.loading = 'eager';
        }
        await new Promise((res) => setTimeout(res, 400));
        return imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'));
      });
      if (brokenImgs.length > 0) {
        throw new Error(`Broken images on ${r}: ${JSON.stringify(brokenImgs)}`);
      }
    }

    // Verify dual-mode toggle works
    await page.goto('http://127.0.0.1:4173/business/workflows.html', { waitUntil: 'networkidle' });
    const beforeBanner = await page.locator('.rm-tech-banner').count();
    if (beforeBanner !== 0) {
      throw new Error('Expected business mode by default (no tech banner)');
    }
    await page.click('.rm-mode-btn:has-text("技术详解")');
    await page.waitForSelector('.rm-tech-banner', { timeout: 3000 });
    const expandedCount = await page.locator('.rm-tech-detail.open').count();
    if (expandedCount < 5) {
      throw new Error(`Expected expanded TechDetail blocks in tech mode, got ${expandedCount}`);
    }

    // Verify PhoneMockup screen switching works
    await page.goto('http://127.0.0.1:4173/products/showcase.html', { waitUntil: 'networkidle' });
    await page.click('.rm-phone-tab:has-text("锁屏提醒界面")');
    await page.waitForSelector('.rm-lock-ack', { timeout: 3000 });

    if (errors.length > 0) {
      throw new Error(`Console/page errors detected:\n${errors.join('\n')}`);
    }

    console.log('End-to-end VitePress verification passed: 7 routes, 21 assets, dual-mode toggle, phone mockup, zero errors.');
  } finally {
    if (browser) await browser.close();
    killTree(previewProc.pid);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
