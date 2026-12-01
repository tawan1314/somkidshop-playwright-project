import { test as base, chromium, Page, devices } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { MainPage } from '../pages/mainPage';
import { ProductListPage } from '../pages/productListPage';
import { ProductInfoPage } from '../pages/productInfoPage';
import { BasketPage } from '../pages/basketPage';
import { baseURL, siteUrl } from '../config/site';
import { uiText } from '../test-data/uiText.data';
import { installRecordingOverlay } from './recordingOverlay';

type ShopFixtures = {
  mainPage: MainPage;
  productListPage: ProductListPage;
  productInfoPage: ProductInfoPage;
  basketPage: BasketPage;
  page: Page;
};

async function preparePage(page: Page) {
  await page.goto(siteUrl('/'));

  const cookieDialog = page.getByRole('dialog', { name: uiText.cookie.dialog });
  if (await cookieDialog.isVisible()) {
    await cookieDialog.getByRole('button', { name: uiText.cookie.accept, exact: true }).click();
  }

  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem('somkid-consent', 'accepted');
  });
  await page.reload();
}

export const test = base.extend<ShopFixtures>({
  page: async ({}, use, testInfo) => {
    const shouldRecordVideo = process.env.RECORD_VIDEO === 'true';
    if (shouldRecordVideo && !process.env.CI) {
      throw new Error('RECORD_VIDEO=true requires CI=true; recording is not supported over CDP.');
    }

    if (process.env.CI) {
      const browser = await chromium.launch({ headless: true });
      try {
        const videoDirectory = shouldRecordVideo ? testInfo.outputPath('video') : undefined;
        if (videoDirectory) {
          mkdirSync(videoDirectory, { recursive: true });
        }
        const context = await browser.newContext({
          ...devices['Pixel 5'],
          ...(videoDirectory ? { recordVideo: { dir: videoDirectory } } : {}),
        });
        await context.clearCookies({ domain: new URL(baseURL).hostname });
        const page = await context.newPage();
        if (shouldRecordVideo) {
          await installRecordingOverlay(page, testInfo.title);
        }
        await preparePage(page);
        const video = shouldRecordVideo ? page.video() : null;
        try {
          await use(page);
        } finally {
          try {
            await context.close();
            if (video) {
              const videoPath = testInfo.outputPath('recording.webm');
              await video.saveAs(videoPath);
              await testInfo.attach('Annotated test recording', {
                path: videoPath,
                contentType: 'video/webm',
              });
            }
          } finally {
            await browser.close();
          }
        }
      } finally {
        if (browser.isConnected()) {
          await browser.close();
        }
      }
    } else {
      const browser = await chromium.connectOverCDP('http://localhost:9222');
      try {
        const context = browser.contexts()[0] ?? await browser.newContext();
        await context.clearCookies({ domain: new URL(baseURL).hostname });
        const page = context.pages()[0] ?? await context.newPage();
        await preparePage(page);
        await use(page);
      } finally {
        await browser.close();
      }
    }
  },

  mainPage: async ({ page }, use) => {
    await use(new MainPage(page));
  },

  productListPage: async ({ page }, use) => {
    await use(new ProductListPage(page));
  },

  productInfoPage: async ({ page }, use) => {
    await use(new ProductInfoPage(page));
  },

  basketPage: async ({ page }, use) => {
    await use(new BasketPage(page));
  },
});

export { expect } from '@playwright/test';