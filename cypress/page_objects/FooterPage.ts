class FooterPage {
  public visit(): void {
    cy.visit("/");
  }

  public verifySocialLink(selector: string, domain: string): void {
    cy.get(selector).should("have.attr", "href").and("include", domain);

    cy.get(selector)
      .should("have.attr", "target", "_blank")
      .and("have.attr", "rel")
      .and("contain", "noreferrer");
  }
}

export default new FooterPage();
