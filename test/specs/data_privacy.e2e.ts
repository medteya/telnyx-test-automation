import DataPrivacyPage from "../pageobjects/DataPrivacyPage";
import testData from "../fixtures/testData.json";

describe("Data Privacy Page Navigation", () => {
  it("TC20 - Verify 'Learn more' link redirects to Data Transfer Impact Assessment page", async () => {
    await DataPrivacyPage.open(testData.urls.dataPrivacyPageUrl);
    await DataPrivacyPage.clickLearnMore();
    await DataPrivacyPage.verifyUrl(testData.urls.dataTransferImpactUrl);
  });
});
