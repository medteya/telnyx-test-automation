import ContactPage from "../page_objects/ContactPage";
import data from "../fixtures/testData.json";

describe("TC2 Contact Us: Form Validation", () => {
  beforeEach(() => {
    ContactPage.visit();
  });

  it("should display required error for First Name field when submitting empty form", () => {
    ContactPage.selectReason(data.contact.support);
    ContactPage.clickSubmit();
    ContactPage.verifyFirstNameError(data.contact.errorMessage);
  });
});
