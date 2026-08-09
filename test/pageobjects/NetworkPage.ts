import { $, browser, expect } from "@wdio/globals";

class NetworkPage {
  public async open(url: string): Promise<void> {
    await browser.url(url);
    await browser.maximizeWindow();

    await browser.execute(() => window.scrollTo(0, 900));
  }

  public async setFilter(
    dropdownLabelText: string,
    optionText: string,
  ): Promise<void> {
    const dropdown = $(
      `//*[contains(text(), '${dropdownLabelText}')]/..//div[contains(@class, 'control') or contains(@class, 'select')] | //*[contains(text(), '${dropdownLabelText}')]/following-sibling::*//button`,
    );
    await dropdown.scrollIntoView({ block: "center" });
    await dropdown.waitForClickable();
    await dropdown.click();

    const option = $(`//*[normalize-space()='${optionText}']`);
    await option.waitForClickable();
    await option.click();
  }

  public async clickMapMarker(countryName: string): Promise<void> {
    const marker = $(
      `//*[local-name()='path' and (@id='path-TH' or @id='path-th')] | //*[local-name()='svg']//title[contains(normalize-space(), '${countryName}')]/parent::*`,
    );

    await marker.scrollIntoView({ block: "center" });

    try {
      await marker.waitForClickable();
      await marker.click();
    } catch {
      await browser.execute((el) => (el as HTMLElement).click(), marker);
    }
  }

  public async expectPopupContent(
    countryName: string,
    services: string[],
  ): Promise<void> {
    const tooltip = $("#tooltip-TH");
    await tooltip.waitForDisplayed();

    const countryElement = tooltip.$(
      `//span[normalize-space()='${countryName}']`,
    );
    await expect(countryElement).toBeDisplayed();

    for (const service of services) {
      const serviceElement = tooltip.$(`//div[contains(text(), '${service}')]`);
      await expect(serviceElement).toBeDisplayed();
    }
  }
}

export default new NetworkPage();
