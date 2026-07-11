class VoiceAiPage {
  private get languageDropdown() {
    return cy.get('button[aria-label="Select language"]').first();
  }

  public visit(): void {
    cy.visit("/voice-ai");
  }
  public selectLanguage(language: string): void {
    this.languageDropdown.click();
    cy.contains('[role="option"]', language).click();
  }
  public bodyContent(expectedText: string): void {
    cy.get("body").should("contain.text", expectedText);
  }
}
export default new VoiceAiPage();
