import ResourcesPage from "../pageobjects/ResourcesPage.js";
import data from "../fixtures/testData.json" with { type: "json" };

describe("TC6 Resources: Filter 'No Results'", () => {
  beforeEach(async () => {
    await ResourcesPage.open();
  });

  it("should display 'No results for this filter' when selecting incompatible filters", async () => {
    await ResourcesPage.selectProductFilter("Video");
    await ResourcesPage.selectContentFilter("News and Events");
    await ResourcesPage.verifyNoResultsMessage(data.noResultsText);
  });
});
