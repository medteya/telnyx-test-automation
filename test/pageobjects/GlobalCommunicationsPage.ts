import { $, browser, expect } from "@wdio/globals";

class GlobalCommunicationsPage {
  public async open(url: string): Promise<void> {
    await browser.url(url);
    await browser.maximizeWindow();
  }

  public async clickAmericasTab(): Promise<void> {
    const americasButton = $(
      '//button[@role="tab" and normalize-space()="Americas"]',
    );
    await americasButton.scrollIntoView({ block: "center" });
    await americasButton.waitForClickable();
    await americasButton.click();
  }

  public async selectCountry(countryName: string): Promise<void> {
    const countryButton = $(
      `//button[.//span[normalize-space()='${countryName}']]`,
    );
    await countryButton.scrollIntoView({ block: "center" });
    await countryButton.waitForClickable();
    await countryButton.click();
  }

  public async expectCardDetails(data: {
    countryName: string;
    categories: string[];
    services: string[];
  }): Promise<void> {
    const cardHeader = $(
      `//div[contains(@class, "rounded-new-sm") and .//span[normalize-space()='${data.countryName}']]//button[normalize-space()="Back"]/ancestor::div[contains(@class, "rounded-new-sm")]`,
    );
    await cardHeader.waitForDisplayed();

    const countryTitle = cardHeader.$(
      `.//span[normalize-space()='${data.countryName}']`,
    );
    await expect(countryTitle).toBeDisplayed();

    for (const category of data.categories) {
      const categoryElement = cardHeader.$(
        `//span[normalize-space()='${category}']`,
      );
      await expect(categoryElement).toBeDisplayed();
    }

    for (const service of data.services) {
      const serviceElement = cardHeader.$(
        `//span[normalize-space()='${service}']`,
      );
      await expect(serviceElement).toBeDisplayed();
    }
  }
}

export default new GlobalCommunicationsPage();
