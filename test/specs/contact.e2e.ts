import ContactPage from "../pageobjects/ContactPage.js";
import data from "../fixtures/testData.json" with { type: "json" };

describe("TC2 Contact Us: Form Validation", () => {
  beforeEach(async () => {
    await ContactPage.open();
  });

  it("should display required error for First Name field when submitting empty form", async () => {
    await ContactPage.selectReason(data.contact.support);
    await ContactPage.clickSubmit();
    await ContactPage.verifyFirstNameError(data.contact.errorMessage);
  });
});
