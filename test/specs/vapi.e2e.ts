import VapiAlternativePage from "../pageobjects/VapiPage";
import testData from "../fixtures/testData.json";

describe("TC19 Vapi Documentation Tab", () => {
  it("should verify 'Read the docs' button opens developer documentation in a new tab", async () => {
    await VapiAlternativePage.open(testData.urls.vapiPageUrl);
    await VapiAlternativePage.clickReadTheDocs();
    await VapiAlternativePage.verifyNewTabUrl(testData.urls.expectedDocUrl);
  });
});
