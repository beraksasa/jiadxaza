import 'dotenv/config';
import { chromium } from 'playwright';

const LOGIN_URL = 'https://mtacc.mobilelegends.com/v2.1/inapp/login-new';

const email = process.env.ML_EMAIL;
const password = process.env.ML_PASSWORD;

if (!email || !password) {
  console.error('Set ML_EMAIL and ML_PASSWORD in .env first.');
  process.exit(1);
}

const browser = await chromium.launch({
  headless: false,
  slowMo: Number(process.env.SLOW_MO || 50)
});

const context = await browser.newContext({
  viewport: { width: 1280, height: 800 }
});

const page = await context.newPage();

async function firstVisible(selectors) {
  for (const selector of selectors) {
    const locator = page.locator(selector).first();
    if (await locator.isVisible({ timeout: 3000 }).catch(() => false)) {
      return locator;
    }
  }

  return null;
}

await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded' });

const emailInput = await firstVisible([
  'input[type="email"]',
  'input[name*="email" i]',
  'input[placeholder*="email" i]',
  'input[placeholder*="akun" i]',
  'input[placeholder*="account" i]',
  'input[type="text"]'
]);

const passwordInput = await firstVisible([
  'input[type="password"]',
  'input[name*="password" i]',
  'input[placeholder*="password" i]',
  'input[placeholder*="kata sandi" i]'
]);

if (!emailInput || !passwordInput) {
  console.error('Could not find login fields. The page markup may have changed.');
  await page.pause();
  await browser.close();
  process.exit(1);
}

await emailInput.fill(email);
await passwordInput.fill(password);

console.log('Email and password filled.');
console.log('If a CAPTCHA appears, solve it manually in the opened browser, then click login.');
console.log('Close the browser or press Ctrl+C in this terminal when finished.');

await page.pause();
await browser.close();
