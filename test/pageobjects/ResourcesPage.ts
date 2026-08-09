import { $, browser } from "@wdio/globals";

class ResourcesPage {
  public async open() {
    await browser.url("/resources");
  }

  public async clickFirstArticle() {
    const firstArticle = $(
      "//h3[contains(text(), 'Most popular')]/following::a[contains(@href, '/resources/')][1]",
    );

    await firstArticle.waitForDisplayed();
    await firstArticle.scrollIntoView();
    await firstArticle.click();
  }

  public async verifyNavigatedToArticle() {
    await expect(browser).not.toHaveUrl("https://telnyx.com/resources");
    await expect(browser).toHaveUrl(expect.stringContaining("/resources/"));
  }

  public async selectProductFilter(filterName: string) {
    const option = $(
      `//button[contains(., '${filterName}')] | //div[@role='button'][contains(text(), '${filterName}')]`,
    );
    await option.scrollIntoView();
    await option.waitForClickable();
    await option.click();
  }

  public async selectContentFilter(filterName: string) {
    const filterButton = $(
      `//button[contains(., '${filterName}')] | //div[@role='button'][contains(text(), '${filterName}')]`,
    );
    await filterButton.scrollIntoView();
    await filterButton.waitForClickable();
    await filterButton.click();
  }

  public async verifyNoResultsMessage(expectedText: string) {
    const message = $(`//*[contains(text(), '${expectedText}')]`);
    await message.waitForDisplayed();
    await expect(message).toBeDisplayed();
  }
}

export default new ResourcesPage();
