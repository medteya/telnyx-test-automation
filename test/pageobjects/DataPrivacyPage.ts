import { $, browser, expect } from "@wdio/globals";

class DataPrivacyPage {
  public async open(url: string): Promise<void> {
    await browser.url(url);
    await browser.maximizeWindow();
  }

  public async clickLearnMore(): Promise<void> {
    const learnMoreButton = $(
      '//a[@id="69e8ad4c61bcb42eedd36ccf" or normalize-space(.)="LEARN MORE"]',
    );
    await learnMoreButton.scrollIntoView({ block: "center" });
    await learnMoreButton.waitForClickable();
    await learnMoreButton.click();
  }

  public async verifyUrl(expectedUrl: string): Promise<void> {
    await browser.waitUntil(async () =>
      (await browser.getUrl()).includes(expectedUrl),
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain(expectedUrl);
  }
}

export default new DataPrivacyPage();
