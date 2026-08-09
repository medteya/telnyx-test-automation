import { $ } from "@wdio/globals";

class ContactPage {
  public get selectDropdown() {
    return $("#Reason_for_Contact__c");
  }

  public get submitButton() {
    return $("button[type='submit']");
  }

  public get firstNameError() {
    return $("#ValidMsgFirstName");
  }

  public async open() {
    await browser.url("/contact-us");
  }

  public async selectReason(value: string) {
    await this.selectDropdown.scrollIntoView({ block: "center" });
    await this.selectDropdown.waitForDisplayed();
    await this.selectDropdown.selectByVisibleText(value);
  }

  public async clickSubmit() {
    await this.submitButton.scrollIntoView({ block: "center" });
    await this.submitButton.waitForClickable();
    await this.submitButton.click();
  }

  public async verifyFirstNameError(expectedMessage: string) {
    await this.firstNameError.waitForDisplayed();
    await expect(this.firstNameError).toHaveText(expectedMessage);
  }
}

export default new ContactPage();
