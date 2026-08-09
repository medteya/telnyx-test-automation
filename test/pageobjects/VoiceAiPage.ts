import { $, browser } from "@wdio/globals";

class VoiceAiPage {
  private get languageDropdown() {
    return $('button[aria-label="Select language"]');
  }

  public async open() {
    await browser.url("/voice-ai");
  }

  public async selectLanguage(language: string) {
    await this.languageDropdown.waitForClickable();
    await this.languageDropdown.click();

    const option = $(`//*[contains(text(), '${language}')]`);
    await option.waitForClickable();
    await option.click();
  }

  public async verifyBodyContent(expectedText: string) {
    const body = $("body");
    await expect(body).toHaveText(expectedText, { containing: true });
  }
}

export default new VoiceAiPage();
