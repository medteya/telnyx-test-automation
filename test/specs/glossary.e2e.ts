import GlossaryPage from "../pageobjects/GlossaryPage.js";
import { browser } from "@wdio/globals";

describe("TC12 Verify Article in AI Glossary", () => {
  it("should load the detailed article page and match the learn-ai subpath URL pattern", async () => {
    await GlossaryPage.visit();
    await GlossaryPage.clickFirstArticleCard();
    await expect(browser).toHaveUrl(
      expect.stringMatching(/^https:\/\/telnyx\.com\/learn-ai\/.+/),
    );
  });
});
