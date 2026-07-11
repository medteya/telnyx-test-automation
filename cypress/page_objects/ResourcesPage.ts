class ResourcesPage {
  public visit(): void {
    cy.visit("/resources");
  }

  public clickFirstArticle(): void {
    cy.get("#ai-codecs-why-bit-rate-matters-for-media-0-_R_9cinqbsnpfjivb_")
      .first()
      .click();
  }
  public verifyNavigatedToArticle(): void {
    cy.url().should("include", "/resources/");
    cy.url().should("not.eq", "https://telnyx.com/resources");
  }

  public selectProductFilter(filterName: string): void {
    cy.contains("span", "Filter by product")
      .closest("div")
      .within(() => {
        cy.contains('[role="button"]', filterName).click();
      });
  }

  public selectContentFilter(filterName: string): void {
    cy.contains("span", "Filter by content type")
      .next()
      .find('[role="button"]')
      .contains(filterName, { matchCase: false })
      .click();
  }

  public verifyNoResultsMessage(expectedText: string): void {
    cy.contains(expectedText).should("be.visible");
  }
}
export default new ResourcesPage();
