import { $, browser } from "@wdio/globals";

class FooterPage {
  public async open() {
    await browser.url("/");
  }

  public async scrollToFooter() {
    await browser.execute(() => window.scrollTo(0, document.body.scrollHeight));
  }

  public async verifySocialLink(selector: string, domain: string) {
    const element = $(selector);
    await element.scrollIntoView({ block: "center" });
    await element.waitForClickable();

    const originalWindow = await browser.getWindowHandle();
    await element.click();

    const handles = await browser.getWindowHandles();
    const newWindow = handles.find((handle) => handle !== originalWindow);

    if (newWindow) {
      await browser.switchWindow(newWindow);

      const currentUrl = await browser.getUrl();
      expect(currentUrl).toContain(domain);

      await browser.closeWindow();
      await browser.switchWindow(originalWindow);
    } else {
      throw new Error(`New window for selector ${selector} did not open.`);
    }
  }

  public async clickFooterLink(linkText: string) {
    const footerLink = $(`//footer//a[normalize-space()='${linkText}']`);
    await footerLink.waitForClickable();
    await footerLink.click();
  }
}

export default new FooterPage();
