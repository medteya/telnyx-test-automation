import { $, browser } from "@wdio/globals";

class HomePage {
  private readonly aiModelContainer = ".flex.flex-col";
  private readonly inputFieldSelector =
    'input[placeholder="Type message here"]';
  private readonly sendButtonText = "SEND MESSAGE";
  private readonly chatMessageSelector = ".p-new-xs";

  public async open(): Promise<void> {
    await browser.url("/");
  }

  public async scrollToSection(sectionHeading: string): Promise<void> {
    const sectionElement = $(
      `//*[contains(translate(normalize-space(text()), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${sectionHeading.toLowerCase()}')]`,
    );

    await browser.waitUntil(
      async () => {
        await sectionElement.scrollIntoView({ block: "center" });
        return await sectionElement.isDisplayed();
      },
      {
        timeoutMsg: `Section containing "${sectionHeading}" did not become visible`,
      },
    );
  }

  public async clickLink(linkText: string): Promise<void> {
    const link = $(
      `//a[normalize-space()='${linkText}'] | //button[normalize-space()='${linkText}']`,
    );
    await link.waitForClickable();
    await link.click();
  }

  public async selectAIModel(modelName: string): Promise<void> {
    const modelOption = $(this.aiModelContainer).$(
      `//*[normalize-space()='${modelName}']`,
    );
    await modelOption.scrollIntoView({ block: "center" });
    await modelOption.waitForClickable();
    await modelOption.click();

    const inputField = $(this.inputFieldSelector);
    await inputField.waitForEnabled();
  }

  public async waitForInputEnabled(): Promise<void> {
    const inputField = $(this.inputFieldSelector);
    await inputField.waitForEnabled();
  }

  public async sendMessage(text: string): Promise<void> {
    await this.waitForInputEnabled();
    const inputField = $(this.inputFieldSelector);
    await inputField.setValue(text);

    const sendButton = $(`button=${this.sendButtonText}`);
    await sendButton.click();
  }

  public async waitForInputDisabled(): Promise<void> {
    const inputField = $(this.inputFieldSelector);
    await browser.waitUntil(
      async () => {
        return await inputField.isEnabled();
      },
      {
        timeoutMsg:
          "Input field did not become enabled after AI response completed",
      },
    );
  }

  public async getMessages() {
    return $$(this.chatMessageSelector);
  }
}

export default new HomePage();
