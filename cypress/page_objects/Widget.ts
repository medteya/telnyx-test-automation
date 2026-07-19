class Widget {
  private readonly widgetButtonSelector = "button.relative.rounded-full";
  private readonly closeButtonSelector = "span.cursor-pointer.rounded-full";
  private readonly messageSelector = "p.text-base";
  private readonly supportLinkText = "here";
  private readonly expectedSupportHref =
    "https://support.telnyx.com/en/articles/8020222-mission-control-portal-ai-chat-support";
  private readonly widgetContainerSelector = ".widget-container";

  private readonly shadowDomConfig = { includeShadowDom: true };

  public open(): void {
    cy.get(this.widgetButtonSelector, this.shadowDomConfig).click();
  }

  public getWidgetMessage(): Cypress.Chainable {
    return cy.get(this.messageSelector, this.shadowDomConfig);
  }

  public verifySupportLink(): void {
    cy.contains("a", this.supportLinkText, this.shadowDomConfig)
      .should("have.attr", "href", this.expectedSupportHref)
      .and("have.attr", "target", "_blank");
  }

  public close(): void {
    cy.get(this.closeButtonSelector, this.shadowDomConfig).click();
  }

  public verifyIsClosed(): void {
    cy.get(this.widgetContainerSelector, this.shadowDomConfig).should(
      "not.exist",
    );
  }
}

export default new Widget();
