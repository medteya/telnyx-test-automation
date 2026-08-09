import { $, browser, expect } from "@wdio/globals";

class AmazonConnectPage {
  public async open(url: string): Promise<void> {
    await browser.url(url);
  }

  public async scrollToSection(sectionHeading: string): Promise<void> {
    const sectionElement = $(
      `//*[contains(translate(normalize-space(text()), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${sectionHeading.toLowerCase()}')]`,
    );

    await browser.waitUntil(
      async () => {
        await sectionElement.scrollIntoView({ block: "center" });
        return await sectionElement.isDisplayed();
      },
      {
        timeoutMsg: `Section containing "${sectionHeading}" did not become visible`,
      },
    );
  }

  public async clickFeatureHeader(featureName: string): Promise<void> {
    const featureHeading = $(
      `//h3[contains(normalize-space(), '${featureName}')] | //*[self::h3 or contains(@class, 'accordion')]//*[normalize-space()='${featureName}']`,
    );
    await featureHeading.scrollIntoView({ block: "center" });
    await featureHeading.waitForClickable();
    await featureHeading.click();
  }

  public async expectAllFeaturesOpen(features: string[]): Promise<void> {
    for (const feature of features) {
      const heading = $(
        `//h3[contains(normalize-space(), '${feature}')] | //*[normalize-space()='${feature}']`,
      );
      await heading.scrollIntoView({ block: "center" });
      await expect(heading).toBeDisplayed();
    }
  }
}

export default new AmazonConnectPage();
