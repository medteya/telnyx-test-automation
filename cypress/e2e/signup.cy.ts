import SignupPage from "../page_objects/SignupPage";

describe("TC1 Freemium Sign-up: Email Validation", () => {
  beforeEach(() => {
    SignupPage.visit();
    SignupPage.clickFreemium();
  });

  it("should display an error when clicking Continue with an empty email", () => {
    SignupPage.clearEmail();
    SignupPage.clickContinue();
    SignupPage.verifyErrorMessage("Please enter an email address.");
  });
});
