import HomePage from "../pageobjects/HomePage.js";
import testData from "../fixtures/testData.json" with { type: "json" };
import { browser } from "@wdio/globals";

describe("TC13 Verify clicking link redirects to Voice AI Agents", () => {
  it("should scroll to section, click the explore button, and redirect successfully", async () => {
    const expectedUrl = (testData as any).urls.voiceAiAgents;
    await HomePage.open();
    await HomePage.scrollToSection("Transform workflows across your business.");
    await HomePage.clickLink("EXPLORE OUR AI ASSISTANT");
    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrl));
  });
});
