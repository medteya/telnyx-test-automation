class SignupPage {
  private readonly freemiumTabSelector = '[role="tab"]';
  private readonly freemiumTabText = "Freemium";
  private readonly emailInputSelector = "#freemium-email";
  private readonly continueButtonText = "Continue";
  private readonly errorMessageSelector = "#freemium-email_message";

  public visit(): void {
    cy.visit("/sign-up");
  }

  public clickFreemium(): void {
    cy.get(this.freemiumTabSelector).contains(this.freemiumTabText).click();
  }

  public clearEmail(): void {
    cy.get(this.emailInputSelector).clear();
  }

  public clickContinue(): void {
    cy.contains("button", this.continueButtonText).click();
  }

  public verifyErrorMessage(expectedMessage: string): void {
    cy.get(this.errorMessageSelector)
      .should("be.visible")
      .and("contain", expectedMessage);
  }
}

export default new SignupPage();
