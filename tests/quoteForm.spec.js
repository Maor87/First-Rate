const { test, expect } = require('@playwright/test');
const { QuotePage } = require('../pages/QuotePage');

test.describe('First-Rate Moving - Quote Form Validation', () => {

  test('Should successfully submit the quote form with valid data', async ({ page }) => {
    const quotePage = new QuotePage(page);

    // 1. Navigate to the site
    await quotePage.navigate();

    //await page.pause();

    // 2. Fill out the form
    await quotePage.fillQuoteForm({
      Fname: 'John',
      Lname: 'Doe',
      email: 'johndoe@example.com',
      phone: '5551234567',
      StartingZipCode: '12345',
      EndingZipCode: '67890',
      DesiredMoveDate: '2026-08-15',
      formFields: 'Local - Within New Jersey',
      message: 'Hello, this is a test message.'
    });

    // 3. Submit the form
    await quotePage.submitForm();

    // 4. Assert the success criteria
    await expect(quotePage.successMessage).toBeVisible();
    await expect(quotePage.successMessage).toHaveText('Your submission was successful!');
  });

  test('Should show validation error when required fields are missing', async ({ page }) => {
    const quotePage = new QuotePage(page);

    await quotePage.navigate();
    // Intentionally leaving fields blank and clicking submit
    await quotePage.submitForm();

    // Assert that native browser validation or custom error messages appear
    // Example: checking if an input is marked as invalid
    const isNameInvalid = await quotePage.firstName.evaluate(input => !input.checkValidity());
    expect(isNameInvalid).toBe(true);
  });
});