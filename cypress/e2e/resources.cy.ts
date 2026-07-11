import ResourcesPage from "../page_objects/ResourcesPage";

describe("TC5 Resources: Article Selection", () => {
  beforeEach(() => {
    ResourcesPage.visit();
  });

  it("should open an article in the same tab", () => {
    ResourcesPage.clickFirstArticle();
    ResourcesPage.verifyNavigatedToArticle();
  });
});
