import { Page, Locator } from "@playwright/test";

export default class LoginLocators {
  constructor(readonly page: Page) {}

  eMailOrPhoneInputField = (): Locator => this.page.locator("#username");
  passwordInputField = (): Locator => this.page.locator("#password");
  signInButton = (): Locator => this.page.getByRole('button', { name: 'Sign in', exact: true });
}
