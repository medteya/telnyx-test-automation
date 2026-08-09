import { $, browser, expect } from "@wdio/globals";

class VapiAlternativePage {
  public async open(url: string): Promise<void> {
    await browser.url(url);
    await browser.maximizeWindow();
  }

  public async clickReadTheDocs(): Promise<void> {
    const readTheDocsButton = $(
      '//a[@id="6a2b31b0bb624100014423b4" or normalize-space(.)="READ THE DOCS"]',
    );
    await readTheDocsButton.scrollIntoView({ block: "center" });
    await readTheDocsButton.waitForClickable();
    await readTheDocsButton.click();
  }

  public async verifyNewTabUrl(expectedUrl: string): Promise<void> {
    await browser.waitUntil(
      async () => (await browser.getWindowHandles()).length > 1,
    );

    const handles = await browser.getWindowHandles();
    await browser.switchToWindow(handles[handles.length - 1]);

    await browser.waitUntil(async () =>
      (await browser.getUrl()).includes(expectedUrl),
    );

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain(expectedUrl);
  }
}

export default new VapiAlternativePage();
