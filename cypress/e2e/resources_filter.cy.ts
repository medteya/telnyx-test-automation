import ResourcesPage from "../page_objects/ResourcesPage";
import data from "../fixtures/testData.json";

describe("TC6 Resources: Filter 'No Results'", () => {
  beforeEach(() => {
    ResourcesPage.visit();
  });

  it("should display 'No results for this filter' when selecting incompatible filters", () => {
    ResourcesPage.selectProductFilter("Video");
    ResourcesPage.selectContentFilter("News and Events");
    ResourcesPage.verifyNoResultsMessage(data.noResultsText);
  });
});
