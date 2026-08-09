import Navbar from "../pageobjects/Navbar.js";
import data from "../fixtures/testData.json" with { type: "json" };

describe("TC4 Pricing Navigation", () => {
  beforeEach(async () => {
    await browser.url("/");
  });

  it("should navigate to Voice API pricing", async () => {
    await Navbar.openPricingMenu();
    await Navbar.selectVoiceApiPricing();
    await Navbar.verifyUrl(data.urls.voiceApiPricing);
  });
});
