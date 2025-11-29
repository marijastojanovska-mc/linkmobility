import { Page, expect } from "@playwright/test";
import LinkedInHomePageLocators from "../locators/linkedInHomePageLocators";

export default class LinkedInHomePageActions {
  linkedInHomePageLocators: LinkedInHomePageLocators;
  constructor(readonly page: Page) {
    this.linkedInHomePageLocators = new LinkedInHomePageLocators(page);
  }


  fillSearchBox = async () => {
    await this.linkedInHomePageLocators.searchField().fill("LINK Mobility");
  };

  clickEnter = async () => {
    await this.linkedInHomePageLocators.searchField().press('Enter');
  };

  clickLinkMobilityLink = async () => {
    await this.linkedInHomePageLocators.linkMobilityLink().click();
  };

  clickJobsTab = async () => {
    await this.linkedInHomePageLocators.jobsTab().click();
  };
}