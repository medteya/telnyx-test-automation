import AmazonConnectPage from "../pageobjects/AmazonConnectPage.js";
import testData from "../fixtures/testData.json" with { type: "json" };

describe("TC16 Amazon Connect: Collapsible Section", () => {
  beforeEach(async () => {
    await AmazonConnectPage.open(testData.urls.amazonConnect);
  });

  it("should verify expanded rows remain open without auto-collapsing", async () => {
    await AmazonConnectPage.scrollToSection(testData.sectionHeading);
    const featuresToClick = testData.featuresToExpand.slice(1);
    for (const feature of featuresToClick) {
      await AmazonConnectPage.clickFeatureHeader(feature);
    }
    const allFeatures = testData.featuresToExpand;
    await AmazonConnectPage.expectAllFeaturesOpen(allFeatures);
  });
});
