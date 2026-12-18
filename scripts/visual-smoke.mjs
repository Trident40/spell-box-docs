import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const devices = [
  { name: 'desktop', width: 1440, height: 1100 },
  { name: 'mobile', width: 390, height: 844 },
];
const routes = [
  '/',
  '/guide/installation',
  '/core/overview',
  '/modules/',
  '/api/',
  '/build/your-first-resource',
  '/reference/config',
];

try {
  for (const device of devices) {
    const page = await browser.newPage({
      viewport: { width: device.width, height: device.height },
      deviceScaleFactor: 1,
    });

    for (const route of routes) {
      const url = `http://127.0.0.1:4173/spell-box-docs${route}`;
      const response = await page.goto(url, { waitUntil: 'networkidle' });
      if (!response?.ok()) {
        throw new Error(`[${device.name}] ${route} returned HTTP ${response?.status() ?? 'no response'}`);
      }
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
          .slice(0, 8);
        return {
          viewport: width,
          document: document.documentElement.scrollWidth,
          hasMainContent: Boolean(document.querySelector('.VPDoc, .VPHero')),
          offenders,
        };
      });

      console.log(`[${device.name}] ${route} ${JSON.stringify(metrics)}`);
      if (!metrics.hasMainContent) {
        throw new Error(`[${device.name}] ${route} did not render VitePress page content`);
      }
      if (metrics.document > metrics.viewport + 1) {
        throw new Error(`[${device.name}] ${route} overflows horizontally: ${metrics.document}px > ${metrics.viewport}px`);
      }
      if (route === '/') {
        await page.screenshot({ path: `spellbox-home-${device.name}.png`, fullPage: true });
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
