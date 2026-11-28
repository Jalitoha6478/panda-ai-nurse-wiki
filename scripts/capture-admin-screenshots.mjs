import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const WIKI_DIR = path.resolve(import.meta.dirname, '..');
const BACKEND_DIR = path.resolve(WIKI_DIR, '..', 'rmguard-backend', 'backend');
const ADMIN_DIR = path.resolve(WIKI_DIR, '..', 'rmguard-backend', 'admin-web');
const OUT_DIR = path.join(WIKI_DIR, 'docs', 'public', 'images', 'admin');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const TEMP_DB_PATH = path.join(BACKEND_DIR, 'data', 'wiki-demo.sqlite');
const TEMP_ACC_DB_PATH = path.join(BACKEND_DIR, 'data', 'wiki-accounts.sqlite');

function killTree(pid) {
  if (!pid) return;
  try {
    spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore' });
  } catch {
    // ignore
  }
}

async function waitForUrl(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function removeTempDbs() {
  for (const suffix of ['', '-wal', '-shm']) {
    for (const base of [TEMP_DB_PATH, TEMP_ACC_DB_PATH]) {
      const f = `${base}${suffix}`;
      if (fs.existsSync(f)) {
        try {
          fs.unlinkSync(f);
        } catch {
          // ignore
        }
      }
    }
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(TEMP_DB_PATH), { recursive: true });
  removeTempDbs();

  const backendProc = spawn(
    process.execPath,
    [path.join(BACKEND_DIR, 'node_modules', 'tsx', 'dist', 'cli.mjs'), 'src/index.ts'],
    {
      cwd: BACKEND_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: {
        ...process.env,
        PORT: '3000',
        HOST: '127.0.0.1',
        DB_PATH: './data/wiki-demo.sqlite',
        ACCOUNT_DB_PATH: './data/wiki-accounts.sqlite'
      }
    }
  );
  backendProc.stdout.on('data', (d) => process.stdout.write(`[backend] ${d}`));
  backendProc.stderr.on('data', (d) => process.stderr.write(`[backend err] ${d}`));

  const adminProc = spawn(
    process.execPath,
    [path.join(ADMIN_DIR, 'node_modules', 'vite', 'bin', 'vite.js'), '--host', '127.0.0.1', '--port', '5173', '--strictPort'],
    {
      cwd: ADMIN_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env }
    }
  );
  adminProc.stdout.on('data', (d) => process.stdout.write(`[admin] ${d}`));
  adminProc.stderr.on('data', (d) => process.stderr.write(`[admin err] ${d}`));

  let browser;
  try {
    await waitForUrl('http://127.0.0.1:3000/health', 45000);
    await waitForUrl('http://127.0.0.1:5173', 45000);

    browser = await chromium.launch({
      executablePath: EDGE_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu']
    });

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();

    // 1. Login page
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });
    await page.waitForSelector('text=登录管理台');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, '01-login.png') });

    // Sign in with default admin / admin123
    await page.click('button:has-text("登录管理台")');
    await page.waitForSelector('text=总览仪表盘', { timeout: 15000 });
    await page.waitForTimeout(800);

    // 2. Dashboard
    await page.screenshot({ path: path.join(OUT_DIR, '02-dashboard.png') });

    // 3. Account Management
    await page.click('.nav-item:has-text("账号与注册二维码")');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '03-accounts.png') });

    // 4. Elder List
    await page.click('.nav-item:has-text("老人档案与二维码")');
    await page.waitForSelector('text=360° 详情 & AI 计划', { timeout: 10000 });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '04-elders.png') });

    // 5. Elder Detail (fullPage so all cards/charts/plans show cleanly)
    await page.click('button:has-text("360° 详情 & AI 计划")');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '05-elder-detail.png'), fullPage: true });

    // 6. IoT Center
    await page.click('.nav-item:has-text("IoT 驱动与边缘网关")');
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT_DIR, '06-iot-center.png') });

    // 7. Alert Center
    await page.click('.nav-item:has-text("告警处置中心")');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '07-alerts.png') });

    // 8. Audit & Privacy
    await page.click('.nav-item:has-text("隐私保护与审计")');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '08-audit-privacy.png') });

    // 9. Simulator Lab
    await page.click('.nav-item:has-text("IoT/天气联调实验室")');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '09-simulator-lab.png') });

    console.log('Successfully captured all 9 admin-web screenshots.');
  } finally {
    if (browser) await browser.close();
    killTree(adminProc.pid);
    killTree(backendProc.pid);
    await new Promise((r) => setTimeout(r, 600));
    removeTempDbs();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
