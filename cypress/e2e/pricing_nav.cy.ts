import Navbar from "../page_objects/Navbar";
import data from "../fixtures/testData.json";

describe("TC4: Pricing Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should navigate to Voice AI pricing", () => {
    Navbar.openPricingMenu();
    Navbar.selectVoiceAiPricing();
    Navbar.verifyUrl(data.urls.voiceAiPricing);
  });
});
