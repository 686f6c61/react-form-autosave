import { expect, test } from '@playwright/test';

test('saves and restores a draft locally, and lets the visitor remove it', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', error => pageErrors.push(error));
  await page.goto('/');
  const name = page.getByRole('textbox', { name: 'Name', exact: true });
  await name.fill('A sample visitor');
  await expect(page.getByText('Data saved in localStorage')).toBeVisible();
  await page.reload();
  await expect(name).toHaveValue('A sample visitor');
  await page.getByRole('button', { name: 'Clear Saved Data' }).click();
  await page.reload();
  await expect(name).toHaveValue('');
  expect(pageErrors).toEqual([]);
});

test('supports the direct docs URL and fits on a mobile viewport', async ({ page }) => {
  await page.goto('/docs');
  await expect(page.getByRole('heading', { name: 'Production Recipes' })).toBeVisible();
  await page.goto('/?demo=wizard');
  await expect(page.getByRole('button', { name: 'Multi-Step Wizard' })).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
