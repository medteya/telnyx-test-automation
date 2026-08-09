import { $, browser } from "@wdio/globals";

class GlossaryPage {
  private readonly glossaryUrl = "/learn-ai";

  public async visit(): Promise<void> {
    await browser.url(this.glossaryUrl);
  }

  public async clickFirstArticleCard(): Promise<string> {
    const firstArticle = $("//a[contains(@href, '/learn-ai/')]");
    await firstArticle.waitForDisplayed();
    await firstArticle.scrollIntoView();

    const articleTitle = await firstArticle.getText();
    await firstArticle.click();

    return articleTitle.trim();
  }
}

export default new GlossaryPage();
