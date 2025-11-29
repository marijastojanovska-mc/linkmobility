import { Page, expect } from "@playwright/test";
import LinkMobilityPageLocators from "../locators/linkMobilityPageLocators";
import LinkMobilityJobPageLocators from "../locators/linkMobilityJobPageLocators";

export default class LinkMobilityJobPageActions {
  linkMobilityJobPageLocators: LinkMobilityJobPageLocators;
  constructor(readonly page: Page) {
    this.linkMobilityJobPageLocators = new LinkMobilityJobPageLocators(page);
  }

  public async assertJobTitleIsVisible() {
    await expect(this.linkMobilityJobPageLocators.titleOfJob()).toContainText("Senior Quality Engineer");
  }

  public async assertPowerShellIsVisible() {
    await expect(this.linkMobilityJobPageLocators.powerShellWord()).toContainText("PowerShell");
  }
  public async assertLinkMobilityIsBold() {
    await expect(this.linkMobilityJobPageLocators.linkMobilityWord()).toBeVisible();
  }
}