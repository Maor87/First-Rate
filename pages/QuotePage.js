class QuotePage {
  /** 
    *@param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Define the locators for the Quote Form fields
    this.firstName = page.locator('input[name="form_fields[name]"]');
    this.lastName = page.locator('input[name="form_fields[field_5565eee]"]'); // Replace with actual selectors
    this.emailInput = page.locator('input[type="email"]');
    this.phoneInput = page.locator('input[type="tel"]');
    this.startingZipCode = page.locator('input[name="form_fields[field_84f0429]"]');
    this.endingZipCode = page.locator('input[name="form_fields[field_bf82226]"]');
    this.DisiredMoveDate = page.locator('input[name="form_fields[field_887525d]"]');
    this.formFields = page.locator('select[name="form_fields[field_dc2a194]"]');
    this.message = page.locator('.form-field-message');
    this.submitButton = page.locator('button.elementor-button.elementor-size-md, .elementor-button[type="submit"]');
    this.successMessage = page.locator('textarea[name="form_fields[message]"]'); 
  }

  async navigate() {
    await this.page.goto('https://firstratemove.com/contact/#form'); // Navigates to baseURL + '/'
  }

  async fillQuoteForm(details) {
    await this.firstName.pressSequentially(details.Fname, { delay: 100 });
    await this.lastName.pressSequentially(details.Lname, { delay: 100 });
    await this.emailInput.pressSequentially(details.email, { delay: 100 });
    await this.phoneInput.pressSequentially(details.phone, { delay: 100 });
    await this.startingZipCode.pressSequentially(details.StartingZipCode, { delay: 100 });
    await this.endingZipCode.pressSequentially(details.EndingZipCode, { delay: 100 });
    await this.DisiredMoveDate.pressSequentially(details.DesiredMoveDate, { delay: 100 });
    //dropdown options
    await this.formFields.selectOption({ label: details.formFields });
    await this.message.pressSequentially(details.message, { delay: 100 });
  }

  async submitForm() {
    await this.submitButton.click();
  }
}

module.exports = { QuotePage };