import { $, browser } from "@wdio/globals";

class Widget {
  private get widgetButton() {
    return $("button.relative.rounded-full");
  }

  private get closeButton() {
    return $("span.cursor-pointer.rounded-full");
  }

  public get widgetMessage() {
    return $("p.text-base");
  }

  public async open() {
    await this.widgetButton.waitForClickable();
    await this.widgetButton.click();
  }

  public async verifySupportLink(expectedUrl: string) {
    const supportLink = $("=here");
    await supportLink.waitForClickable();
    await supportLink.click();

    await browser.waitUntil(async () => {
      const handles = await browser.getWindowHandles();
      return handles.length > 1;
    });

    const handles = await browser.getWindowHandles();
    await browser.switchToWindow(handles[1]);

    await expect(browser).toHaveUrl(expectedUrl);

    await browser.closeWindow();
    await browser.switchToWindow(handles[0]);
  }

  public async close() {
    await this.closeButton.waitForClickable();
    await this.closeButton.click();
  }

  public async verifyIsClosed() {
    await this.widgetButton.waitForClickable();
    await expect(this.widgetButton).toBeDisplayed();
  }
}

export default new Widget();
