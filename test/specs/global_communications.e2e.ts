import GlobalCommunicationsPage from "../pageobjects/GlobalCommunicationsPage";
import canadaData from "../fixtures/testData.json";

describe("TC18 Global Communication Filter", () => {
  it("should verify Canada services", async () => {
    await GlobalCommunicationsPage.open(
      "https://telnyx.com/global-communications",
    );
    await GlobalCommunicationsPage.clickAmericasTab();
    await GlobalCommunicationsPage.selectCountry(canadaData.countryName);
    await GlobalCommunicationsPage.expectCardDetails(canadaData);
  });
});
