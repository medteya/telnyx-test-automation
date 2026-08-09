import Widget from "../pageobjects/Widget.js";
import testData from "../fixtures/testData.json" with { type: "json" };

describe("AI Widget Functionality", () => {
  beforeEach(async () => {
    await browser.url("/");
  });

  it("TC7 AI Widget: Display", async () => {
    await Widget.open();
    await Widget.widgetMessage.waitForDisplayed();
    await expect(Widget.widgetMessage).toHaveText(
      expect.stringContaining(testData.widgetMessage),
    );
  });

  it("TC8 AI Widget: Support Link", async () => {
    await Widget.open();
    await Widget.verifySupportLink(testData.expectedLinks[0]);
  });

  it("TC9 AI Widget: Closing", async () => {
    await Widget.open();
    await Widget.close();
    await Widget.verifyIsClosed();
  });
});
