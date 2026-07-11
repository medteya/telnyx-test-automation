class ContactPage {
  private get selectDropdown() {
    return cy.get("#Reason_for_Contact__c");
  }

  private get submitButton() {
    return cy.contains("button", "Submit");
  }

  private get firstNameError() {
    return cy.get("#ValidMsgFirstName");
  }

  public visit(): void {
    cy.visit("/contact-us");
  }
  public selectReason(value: string): void {
    this.selectDropdown.select(value);
  }
  public clickSubmit(): void {
    this.submitButton.click();
  }
  public verifyFirstNameError(expectedMessage: string): void {
    this.firstNameError.should("be.visible").and("have.text", expectedMessage);
  }
}
export default new ContactPage();
