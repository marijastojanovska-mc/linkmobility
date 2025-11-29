import { Page, expect } from "@playwright/test";
import LoginLocators from "../locators/loginPageLocators";

export default class LoginActions {
  loginLocators: LoginLocators;
  constructor(readonly page: Page) {
    this.loginLocators = new LoginLocators(page);
  }

  public async goto() {
    await this.page.goto("https://www.linkedin.com/feed");
  }

  fillEmailOrPhone = async () => {
    await this.loginLocators.eMailOrPhoneInputField().fill("aanevska81@gmail.com");
  };

  fillPasswordInputField = async () => {
    await this.loginLocators.passwordInputField().fill("Skopje12345");
  };

  clickSignInButton = async () => {
    await this.loginLocators.signInButton().click({ timeout: 30000 }); // 30 seconds timeout to manually pass the captcha
  };
}