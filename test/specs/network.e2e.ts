import NetworkPage from "../pageobjects/NetworkPage.js";
import testData from "../fixtures/testData.json" with { type: "json" };

describe("TC17 Interactive Map Verification", () => {
  beforeEach(async () => {
    await NetworkPage.open(testData.urls.networkPage);
  });

  it("should filter options to show Thailand", async () => {
    await NetworkPage.setFilter("Services", testData.networkFilters.service);
    await NetworkPage.setFilter("Region", testData.networkFilters.region);

    await NetworkPage.clickMapMarker(testData.mapMarker);
    await NetworkPage.expectPopupContent(testData.mapMarker, [
      "Local",
      "Mobile",
    ]);
  });
});
