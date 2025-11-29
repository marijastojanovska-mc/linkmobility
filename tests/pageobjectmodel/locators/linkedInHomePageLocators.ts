import { Page, Locator } from "@playwright/test";

export default class LinkedInHomePageLocators {
  constructor(readonly page: Page) { }

  searchField = (): Locator => this.page.getByRole('combobox', { name: 'Search' });
  linkMobilityLink = (): Locator => this.page.getByRole('link', { name: 'LINK Mobility' });
  jobsTab = (): Locator => this.page.getByRole('link', { name: 'Jobs' }).nth(1);
}