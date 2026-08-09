import SignupPage from "../pageobjects/SignupPage.js";

describe("TC1 Freemium Sign-up: Email Validation", () => {
  beforeEach(async () => {
    await SignupPage.open();
    await SignupPage.clickFreemium();
  });

  it("should display an error when clicking Continue with an empty email", async () => {
    await SignupPage.clearEmail();
    await SignupPage.clickContinue();
    await SignupPage.verifyErrorMessage("Please enter an email address.");
  });
});
