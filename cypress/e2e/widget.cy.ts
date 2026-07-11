import Widget from "../page_objects/Widget";
import testData from "../fixtures/testData.json";

describe("AI Widget Functionality", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("TC7 - AI Widget: Display", () => {
    Widget.open();
    Widget.widgetMessage
      .should("be.visible")
      .and("contain", testData.widgetMessage);
  });

  it("TC8 - AI Widget: Support Link", () => {
    Widget.open();
    Widget.verifySupportLink();
  });

  it("TC9 - AI Widget: Closing", () => {
    Widget.open();
    Widget.close();
    Widget.verifyIsClosed();
  });
});
