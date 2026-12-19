const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const origin = process.argv[2] || 'http://localhost:3000';
const baseUrl = '/preview/docs/';
const comparison = `${baseUrl}tools/compare`;

async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_EXECUTABLE,
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const specResponses = [1, 2].map((version) =>
      page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === `${baseUrl}oas/v${version}.yaml`,
      ),
    );
    await page.goto(`${origin}${comparison}?from=1&to=2#getWidget`);
    for (const response of await Promise.all(specResponses)) {
      assert.equal(response.status(), 200);
    }

    const endpoint = page.locator('#getWidget');
    await endpoint.waitFor();
    await endpoint
      .getByText('Change: response code 200', { exact: true })
      .click();
    await endpoint.getByText('label', { exact: true }).waitFor();
    await endpoint
      .getByText('Added: response code 201', { exact: true })
      .click();
    await endpoint.getByText('Added: text/plain', { exact: true }).click();
    await endpoint.getByText('hello').waitFor();

    const docsPath = `${baseUrl}api/v2/getWidget`;
    assert.equal(
      await endpoint.locator(`a[href="${baseUrl}api/v1/getWidget"]`).count(),
      1,
    );
    const [docs] = await Promise.all([
      page.waitForEvent('popup'),
      endpoint.locator(`a[href="${docsPath}"]`).click(),
    ]);
    await docs
      .getByRole('heading', { name: 'Get widget in version 2' })
      .waitFor();
    assert.equal(new URL(docs.url()).pathname.replace(/\/$/, ''), docsPath);

    await page
      .getByRole('button', { name: 'Other endpoints', exact: true })
      .click();
    await page.getByRole('button', { name: 'Widgets', exact: true }).click();
    const sidebarLink = page.getByRole('link', {
      name: 'getWidget',
      exact: true,
    });
    assert.equal(
      await sidebarLink.getAttribute('href'),
      `${comparison}?from=1&to=2#getWidget`,
    );
    await sidebarLink.click();

    await page.getByRole('button', { name: 'Version 1', exact: true }).click();
    await page
      .locator('.dropdown__menu:visible')
      .getByText('Version 2')
      .click();
    await page.waitForURL(`${origin}${comparison}?from=2&to=2`);
    assert.deepEqual(errors, []);
    console.log('Standalone comparison passed in Chromium.');
  } finally {
    await browser.close();
  }
}

check().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
