class FooterPage {
  private readonly homeUrl = "/";

  public visit(): void {
    cy.visit(this.homeUrl);
  }

  public getSocialLink(selector: string) {
    return cy.get(selector);
  }

  public clickFooterLink(linkText: string): void {
    cy.contains("a", linkText).click();
  }
}

export default new FooterPage();
