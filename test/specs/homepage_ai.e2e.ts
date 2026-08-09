import HomePage from "../pageobjects/HomePage.js";

describe("Homepage AI Chat Interactions", () => {
  beforeEach(async () => {
    await HomePage.open();
  });

  it("TC14 Chat: Select AI Model and Send", async () => {
    await HomePage.selectAIModel("Kimi K2.5");
    await HomePage.sendMessage("Hello");

    const messages = await HomePage.getMessages();
    const lastMessage = messages[(await messages.length) - 1];
    await expect(lastMessage).toHaveText(expect.stringContaining("Hello"));
    await expect(lastMessage).toBeDisplayed();
  });

  it("TC15 Chat: Multi-Message Flow", async () => {
    const chatMessages = [
      "What is Telnyx?",
      "How do I get started?",
      "Where can I use your services?",
    ];

    for (const message of chatMessages) {
      await HomePage.sendMessage(message);
      await HomePage.waitForInputDisabled();
    }

    const messages = await HomePage.getMessages();
    const totalMessages = await messages.length;
    expect(totalMessages).toBeGreaterThanOrEqual(6);
  });
});
