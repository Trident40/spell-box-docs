import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const cases = [
  { name: 'desktop', width: 1440, height: 1100 },
  { name: 'mobile', width: 390, height: 844 },
];

try {
  for (const device of cases) {
    const page = await browser.newPage({
      viewport: { width: device.width, height: device.height },
      deviceScaleFactor: 1,
    });
    await page.goto('http://127.0.0.1:4173/spell-box-docs/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll('body *')]
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            tag: el.tagName.toLowerCase(),
            className: typeof el.className === 'string' ? el.className : '',
            id: el.id,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter((el) => el.right > width + 1 || el.left < -1)
        .sort((a, b) => b.right - a.right)
        .slice(0, 12);
      return {
        viewport: width,
        document: document.documentElement.scrollWidth,
        offenders,
      };
    });
    console.log(`[${device.name}] ${JSON.stringify(metrics)}`);
    await page.screenshot({ path: `spellbox-home-${device.name}.png`, fullPage: true });
    if (metrics.document > metrics.viewport + 1) {
      throw new Error(`${device.name} layout overflows horizontally: ${metrics.document}px > ${metrics.viewport}px`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
