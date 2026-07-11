class Navbar {
  private get voiceAiPricingLink() {
    return cy.contains("a", "Save up to 45%");
  }

  public openPricingMenu(): void {
    cy.contains("button", "Pricing").should("be.visible").click();
  }

  public selectVoiceAiPricing(): void {
    this.voiceAiPricingLink.should("be.visible").click();
  }

  public verifyUrl(expectedUrl: string): void {
    cy.url().should("include", expectedUrl);
  }
}
export default new Navbar();
