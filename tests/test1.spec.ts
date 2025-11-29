import { test, expect } from '@playwright/test'
import LoginActions from './pageobjectmodel/actions/loginPageActions';
import LinkedInHomePageActions from './pageobjectmodel/actions/linkedInHomePageActions';
import LinkMobilityPageActions from './pageobjectmodel/actions/linkMobilityPageActions';
import LinkMobilityJobPageActions from './pageobjectmodel/actions/linkMobilityJobPageActions';


test("Link Mobility Job Ad", async ({ page }) => {

  const loginActions = new LoginActions(page);
  const linkedInHomePageActions = new LinkedInHomePageActions(page);
  const linkMobilityPageActions = new LinkMobilityPageActions(page);

  await loginActions.goto();
  await loginActions.fillEmailOrPhone();
  await loginActions.fillPasswordInputField();
  await loginActions.clickSignInButton();
  await linkedInHomePageActions.fillSearchBox();
  await linkedInHomePageActions.clickEnter();
  await linkedInHomePageActions.clickLinkMobilityLink();
  await linkMobilityPageActions.clickJobsTab();
  await linkMobilityPageActions.fillSearchBox();
  const linkMobilityJobPageActions = new LinkMobilityJobPageActions(await linkMobilityPageActions.clickSearchJobButton());// new tab is created when search button is clicked
  await linkMobilityJobPageActions.assertJobTitleIsVisible();
  await linkMobilityJobPageActions.assertPowerShellIsVisible();
  await linkMobilityJobPageActions.assertLinkMobilityIsBold();
});

