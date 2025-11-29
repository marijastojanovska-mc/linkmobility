import { Page, expect } from "@playwright/test";
import LinkMobilityPageLocators from "../locators/linkMobilityPageLocators";

export default class LinkMobilityPageActions {
  linkMobilityPageLocators: LinkMobilityPageLocators;
  constructor(readonly page: Page) {
    this.linkMobilityPageLocators = new LinkMobilityPageLocators(page);
  }

  clickJobsTab = async () => {
    await this.linkMobilityPageLocators.jobsTab().click();
  };

  fillSearchBox = async () => {
    await this.linkMobilityPageLocators.jobsSearchBox().fill('Senior Quality Engineer');
  };

  clickSearchJobButton = async () => {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.linkMobilityPageLocators.searchJobButton().click(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  };
}