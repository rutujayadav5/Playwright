import { test, expect } from '@playwright/test';

/*test('Verify example.com page loads', async ({ page }) => {
  // Open the page
  await page.goto('https://example.com');

  // Verify the page title contains "Example"
  await expect(page).toHaveTitle(/Example/);

  // Verify the text "Example Domain" is visible
  await expect(page.getByText('Example Domain')).toBeVisible();
});


test('Verify example.com page has text Example Domain', async ({ page }) => {
  // Open the page
  await page.goto('https://example.com');

  // Assignment 2: Find an element
  await expect(page.getByText('Example Domain')).toBeVisible();

  // Set an exact match:
  await expect(page.getByText('Example Domain', { exact: true })).toBeVisible();
});
*/
/*
test('Assignment 3: Fill a form', async ({ page }) => {
  // Open Wikipedia
  await page.goto('https://www.wikipedia.org');

  // Type "Playwright" in the search box
  await page.getByLabel('Search Wikipedia').fill('Playwright');

  // Click the search button
  await page.getByRole('button', { name: /search/i }).click();

  // Verify the page title contains "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});*/


/*test('Assignment 4: Wait for navigation', async ({ page }) => {
  // Open Wikipedia
  await page.goto('https://www.wikipedia.org');

  // Type "Playwright" in the search box
  await page.getByLabel('Search Wikipedia').fill('Software testing');

  // Click the search button
  await page.getByRole('button', { name: /search/i }).click();

  // Wait until page navigation is complete
  await page.waitForLoadState('domcontentloaded');

  await expect(
    page.getByRole('heading', { name: 'Software testing' })
  ).toBeVisible();

  await page.getByRole('heading', { name: 'Software testing' }).click();

  await page.screenshot({ path: 'wikipedia heading.png',fullPage: true });

  console.log('Page opened successfully and the heading was displayed successfully!');
});*/

/*
test('headed vs headless demo', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});*/


test('Wikipedia search shows results for Automation testing', async ({ page }) => {
  // Open Wikipedia
  await page.goto('https://www.wikipedia.org');

  // Search for "Automation testing"
  await page.getByLabel('Search').fill('Automation testing');
  await page.getByRole('button', { name: /search/i }).click();

  // Verify at least one search result is visible
  const results = page.locator('#mw-content-text');

  await expect(results.first()).toBeVisible();

  // Verify search box is visible
  const results_search = page.locator('#simpleSearch');

  
  await expect(results_search.first()).toBeVisible();
});