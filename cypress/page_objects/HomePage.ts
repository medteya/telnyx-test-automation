class HomePage {
  private readonly aiModelContainer = ".flex.flex-col";
  private readonly inputFieldSelector =
    'input[placeholder="Type message here"]';
  private readonly sendButtonText = "SEND MESSAGE";
  private readonly chatMessageSelector = ".p-new-xs";

  public visit(): void {
    cy.visit("/");
  }

  public scrollToSection(sectionHeading: string): void {
    cy.contains("h2", sectionHeading).should("exist").scrollIntoView();
  }

  public clickLink(linkText: string): void {
    cy.contains("a", linkText).should("be.visible").click({ force: true });
  }

  public selectAIModel(modelName: string): void {
    cy.get(this.aiModelContainer)
      .contains("button", modelName)
      .click({ force: true });

    cy.get(this.inputFieldSelector, { timeout: 15000 }).should(
      "not.be.disabled",
    );
  }

  public waitForInputEnabled(): void {
    cy.get(this.inputFieldSelector, { timeout: 20000 }).should(
      "not.be.disabled",
    );
  }

  public sendMessage(text: string): void {
    this.waitForInputEnabled();
    cy.get(this.inputFieldSelector).type(text);
    cy.contains("button", this.sendButtonText).click();
  }

  public waitForInputDisabled(): void {
    cy.get(this.inputFieldSelector, { timeout: 20000 }).should("be.disabled");
  }

  public getMessages(): Cypress.Chainable {
    return cy.get(this.chatMessageSelector);
  }
}

export default new HomePage();
