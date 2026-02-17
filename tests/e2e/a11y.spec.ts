import { test, expect } from '@playwright/test';

const axeSource = require('axe-core').source;

test('basic accessibility scan - main page', async ({ page }) => {
  await page.goto('/');
  // inject axe-core script
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () => {
    // @ts-ignore - axe will be on window
    return await (window as any).axe.run();
  });
  // Log violations for visibility
  console.log('a11y violations', results.violations.map((v: any) => v.id));
  expect(results.violations.length).toBe(0);
});
