class VoiceAiPage {
  private readonly voiceAiUrl = "/voice-ai";
  private readonly languageDropdownSelector =
    'button[aria-label="Select language"]';
  private readonly languageOptionSelector = '[role="option"]';
  private readonly bodySelector = "body";

  public visit(): void {
    cy.visit(this.voiceAiUrl);
  }

  public selectLanguage(language: string): void {
    cy.get(this.languageDropdownSelector).first().click();
    cy.contains(this.languageOptionSelector, language).click();
  }

  public bodyContent(expectedText: string): void {
    cy.get(this.bodySelector).should("contain.text", expectedText);
  }
}

export default new VoiceAiPage();
