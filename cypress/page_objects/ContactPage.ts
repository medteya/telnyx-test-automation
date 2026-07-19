class ContactPage {
  private readonly contactUrl = "/contact-us";
  private readonly reasonDropdownSelector = "#Reason_for_Contact__c";
  private readonly submitButtonText = "Submit";
  private readonly firstNameErrorSelector = "#ValidMsgFirstName";

  public visit(): void {
    cy.visit(this.contactUrl);
  }

  public selectReason(value: string): void {
    cy.get(this.reasonDropdownSelector).select(value);
  }

  public clickSubmit(): void {
    cy.contains("button", this.submitButtonText).click();
  }

  public getFirstNameError(): Cypress.Chainable {
    return cy.get(this.firstNameErrorSelector);
  }
}

export default new ContactPage();
