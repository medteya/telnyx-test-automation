class Widget {
  private get widgetButton() {
    return cy.get("button.relative.rounded-full", { includeShadowDom: true });
  }

  private get closeButton() {
    return cy.get("span.cursor-pointer.rounded-full", {
      includeShadowDom: true,
    });
  }

  public open(): void {
    this.widgetButton.click();
  }
  public get widgetMessage() {
    return cy.get("p.text-base", { includeShadowDom: true });
  }
  public verifySupportLink(): void {
    cy.contains("a", "here", { includeShadowDom: true })
      .should(
        "have.attr",
        "href",
        "https://support.telnyx.com/en/articles/8020222-mission-control-portal-ai-chat-support",
      )
      .and("have.attr", "target", "_blank");
  }

  public close(): void {
    this.closeButton.click();
  }
  public verifyIsClosed(): void {
    cy.get(".widget-container", { includeShadowDom: true }).should("not.exist");
  }
}
export default new Widget();
