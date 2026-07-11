class SignupPage {
  private get freemiumTab() {
    return cy.get('[role="tab"]').contains("Freemium");
  }
  private get emailInput() {
    return cy.get("#freemium-email");
  }
  private get continueButton() {
    return cy.contains("button", "Continue");
  }
  private get errorMessage() {
    return cy.get("#freemium-email_message");
  }

  public visit(): void {
    cy.visit("/sign-up");
  }
  public clickFreemium(): void {
    this.freemiumTab.click();
  }
  public clearEmail(): void {
    this.emailInput.clear();
  }
  public clickContinue(): void {
    this.continueButton.click();
  }
  public verifyErrorMessage(expectedMessage: string): void {
    this.errorMessage.should("be.visible").and("contain", expectedMessage);
  }
}

export default new SignupPage();
