class GlossaryPage {
  private readonly glossaryUrl = "/learn-ai";

  public visit(): void {
    cy.visit(this.glossaryUrl);
  }

  public clickArticleCard(title: string): void {
    cy.contains("a", title).click();
  }
}

export default new GlossaryPage();
