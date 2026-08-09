import ResourcesPage from "../pageobjects/ResourcesPage.js";

describe("TC5 Resources: Article Selection", () => {
  beforeEach(async () => {
    await ResourcesPage.open();
  });

  it("should open an article in the same tab", async () => {
    await ResourcesPage.clickFirstArticle();
    await ResourcesPage.verifyNavigatedToArticle();
  });
});
