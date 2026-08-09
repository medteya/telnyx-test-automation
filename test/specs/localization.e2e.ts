import VoiceAiPage from "../pageobjects/VoiceAiPage.js";
import data from "../fixtures/testData.json" with { type: "json" };

describe("TC3 Localization: Spanish Switch", () => {
  beforeEach(async () => {
    await VoiceAiPage.open();
  });

  it("should translate page content to Spanish", async () => {
    await VoiceAiPage.selectLanguage("Spanish");
    await VoiceAiPage.verifyBodyContent(data.spanishTranslation);
  });
});
