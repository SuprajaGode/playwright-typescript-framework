import { Page, Locator } from '@playwright/test';

export class FormPage {
  readonly page: Page;
  readonly textInput: Locator;
  readonly passwordInput: Locator;
  readonly textareaInput: Locator;
  readonly disabledInput: Locator;
  readonly readonlyInput: Locator;
  readonly dropdown: Locator;
  readonly defaultCheckbox: Locator;
  readonly checkedCheckbox: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Define all locators
    this.textInput = page.getByRole('textbox', { name: 'Text input' });
    this.passwordInput = page.getByLabel('Password');
    this.textareaInput = page.getByRole('textbox', { name: 'Textarea' });
    this.disabledInput = page.getByLabel('Disabled input');
    this.readonlyInput = page.getByLabel('Readonly input');
    this.dropdown = page.getByLabel('Dropdown (select)');
    this.defaultCheckbox = page.getByRole('checkbox', { name: 'Default checkbox' });
    this.checkedCheckbox = page.getByRole('checkbox', { name: 'Checked checkbox' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }

  /**
   * Navigate to the form page
   */
  async goto(): Promise<void> {
    await this.page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  }

  /**
   * Fill the basic form fields
   */
  async fillBasicForm(name: string, password: string, message?: string): Promise<void> {
    await this.textInput.fill(name);
    await this.passwordInput.fill(password);
    
    if (message) {
      await this.textareaInput.fill(message);
    }
  }

  /**
   * Select dropdown option by value
   */
  async selectDropdownOption(value: string): Promise<void> {
    await this.dropdown.selectOption(value);
  }

  /**
   * Select dropdown option by visible text
   */
  async selectDropdownByText(text: string): Promise<void> {
    await this.dropdown.selectOption({ label: text });
  }

  /**
   * Check the default checkbox
   */
  async checkDefaultCheckbox(): Promise<void> {
    await this.defaultCheckbox.check();
  }

  /**
   * Submit the form
   */
  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  /**
   * Complete form submission with all fields
   */
  async completeFormSubmission(
    name: string, 
    password: string, 
    dropdownValue: string,
    checkBox: boolean = false
  ): Promise<void> {
    await this.fillBasicForm(name, password);
    await this.selectDropdownOption(dropdownValue);
    
    if (checkBox) {
      await this.checkDefaultCheckbox();
    }
    
    await this.submit();
  }

  /**
   * Verify form elements are visible
   */
  async verifyFormElementsVisible(): Promise<void> {
    await this.textInput.waitFor({ state: 'visible' });
    await this.passwordInput.waitFor({ state: 'visible' });
    await this.submitButton.waitFor({ state: 'visible' });
  }
}