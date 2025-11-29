import { Page, Locator } from "@playwright/test";

export default class LinkMobilityPageLocators {
  constructor(readonly page: Page) { }

  jobsTab = (): Locator => this.page.getByRole('link', { name: 'Jobs' }).nth(1);
  jobsSearchBox = (): Locator => this.page.getByPlaceholder('Job title or keyword');
  searchJobButton = (): Locator => this.page.getByRole('link', { name: 'Search' });
}