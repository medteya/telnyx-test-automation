import { $, browser } from "@wdio/globals";

class Navbar {
  private get pricingButton() {
    return $("button=Pricing");
  }

  private get voiceApiCard() {
    return $("//div[contains(., 'Voice API')]");
  }

  public async openPricingMenu() {
    await this.pricingButton.click();
  }

  public async selectVoiceApiPricing() {
    await this.voiceApiCard.waitForDisplayed();
    await this.voiceApiCard.click();
  }

  public async verifyUrl(expectedUrl: string) {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrl));
  }
}

export default new Navbar();
