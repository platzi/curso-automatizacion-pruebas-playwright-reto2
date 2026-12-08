import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Realizar una busqueda que no tenga resultados', async ({ page }) => {
  await page.locator('span.DocSearch-Button-Placeholder').click();

  await page.getByPlaceholder('Search docs').click();

  await page.getByPlaceholder('Search docs').fill('hascontent');

  expect(page.locator('.DocSearch-Title')).toBeVisible();

  expect(page.locator('.DocSearch-Title')).toHaveText('No results found for "hascontent"');

})

test('Limpiar el input de busqueda', async ({ page }) => {
  await page.getByRole('button', { name: 'Search' }).click();

  const searchBox = page.getByPlaceholder('Search docs');

  await searchBox.click();

  await searchBox.fill('somerandomtext');

  await expect(page.locator('.DocSearch-NoResults')).toHaveText('No results found for "somerandomtext"');

  await page.getByRole('button', { name: 'Clear the query' }).click();

  await expect(searchBox).toHaveAttribute('value', '');
});

test('Realizar una busqueda que genere al menos tenga un resultado', async ({ page }) => {
  await page.getByRole('button', { name: 'Search ' }).click();

  const searchBox = page.getByPlaceholder('Search docs');

  await searchBox.click();

  await page.getByPlaceholder('Search docs').fill('havetext');

  const dropdown = page.locator('div.DocSearch-Dropdown-Container');

  // Verifica que el texto exista y esté visible en pantalla
  await expect(dropdown.getByText('havetext').first()).toBeVisible();

  // Verify there are sections in the results
  await page.locator('div.DocSearch-Dropdown-Container section').nth(1).waitFor();
  const numberOfResults = await page.locator('div.DocSearch-Dropdown-Container section').count();
  await expect(numberOfResults).toBeGreaterThan(0);

});