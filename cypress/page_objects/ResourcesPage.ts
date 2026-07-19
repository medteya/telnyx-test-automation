class ResourcesPage {
  public visit(): void {
    cy.visit("/resources");
  }

  private readonly popularArticlesContainer = ".glider-track";
  private readonly articleLink = 'a[href*="/resources/"]';
  private readonly productFilterLabel = "Filter by product";
  private readonly contentTypeLabel = "Filter by content type";
  private readonly resourcesUrlPart = "/resources/";

  public clickFirstPopularArticle(): void {
    cy.get(this.popularArticlesContainer)
      .find(this.articleLink)
      .first()
      .click();
  }
  public verifyNavigatedToArticle(): void {
    cy.url().should("include", this.resourcesUrlPart);
    cy.url().should("not.eq", "https://telnyx.com/resources");
  }

  public selectProductFilter(filterName: string): void {
    cy.contains("span", this.productFilterLabel)
      .closest("div")
      .within(() => {
        cy.contains('[role="button"]', filterName).click();
      });
  }

  public selectContentFilter(filterName: string): void {
    cy.contains("span", this.contentTypeLabel)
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
