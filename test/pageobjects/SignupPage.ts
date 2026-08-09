import { $, browser } from "@wdio/globals";

class SignupPage {
  private get freemiumTab() {
    return $('[role="tab"]=Freemium');
  }

  private get emailInput() {
    return $("#freemium-email");
  }

  private get continueButton() {
    return $("button=Continue");
  }

  private get errorMessage() {
    return $("#freemium-email_message");
  }

  public async open() {
    await browser.url("/sign-up");
  }

  public async clickFreemium() {
    await this.freemiumTab.waitForClickable();
    await this.freemiumTab.click();
  }

  public async clearEmail() {
    await this.emailInput.waitForDisplayed();
    await this.emailInput.setValue("");
  }

  public async clickContinue() {
    await this.continueButton.waitForClickable();
    await this.continueButton.click();
  }

  public async verifyErrorMessage(expectedMessage: string) {
    await this.errorMessage.waitForDisplayed();
    await expect(this.errorMessage).toHaveText(
      expect.stringContaining(expectedMessage),
    );
  }
}

export default new SignupPage();
