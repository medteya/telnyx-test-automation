import FooterPage from "../pageobjects/FooterPage.js";
import data from "../fixtures/testData.json" with { type: "json" };
import { browser } from "@wdio/globals";

describe("Footer Functionality", () => {
  beforeEach(async () => {
    await FooterPage.open();
    await FooterPage.scrollToFooter();
  });

  it("TC10 - should verify all social links", async () => {
    for (const link of data.socialLinks) {
      await FooterPage.verifySocialLink(link.selector, link.domain);
    }
  });

  it("TC11 - should verify AI Glossary link", async () => {
    const glossaryUrl = (data as any).urls.aiGlossary;

    await FooterPage.clickFooterLink("AI Glossary");

    await expect(browser).toHaveUrl(glossaryUrl);
  });
});
