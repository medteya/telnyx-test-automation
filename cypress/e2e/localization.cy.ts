import VoiceAiPage from "../page_objects/VoiceAiPage";
import data from "../fixtures/testData.json";

describe("TC3 Localization: Spanish Switch", () => {
  beforeEach(() => {
    VoiceAiPage.visit();
  });

  it("should translate page content to Spanish", () => {
    VoiceAiPage.selectLanguage("Spanish");
    VoiceAiPage.bodyContent(data.spanishTranslation);
  });
});
