class Navbar {
  private readonly pricingButtonText = "Pricing";
  private readonly voiceAiPricingText = "STT + TTS";

  public openPricingMenu(): void {
    cy.contains("button", this.pricingButtonText).should("be.visible").click();
  }

  public selectVoiceAiPricing(): void {
    cy.contains("a", this.voiceAiPricingText).should("be.visible").click();
  }

  public verifyUrl(expectedUrl: string): void {
    cy.url().should("include", expectedUrl);
  }
}

export default new Navbar();
