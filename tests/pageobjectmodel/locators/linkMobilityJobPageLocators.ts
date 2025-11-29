import { Page, Locator } from "@playwright/test";

export default class LinkMobilityJobPageLocators {
  constructor(readonly page: Page) {}

  titleOfJob = (): Locator => this.page.getByRole('link',  { name: 'Senior Quality Engineer', exact: true });
  powerShellWord = (): Locator => this.page.getByText('Hands-on experience with');
  linkMobilityWord = (): Locator => this.page.locator('strong', { hasText: 'LINK Mobility' });
}