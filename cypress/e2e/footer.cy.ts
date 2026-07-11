import FooterPage from "../page_objects/FooterPage";
import data from "../fixtures/testData.json";

describe("TC10 Footer: Social Links", () => {
  beforeEach(() => {
    FooterPage.visit();
  });

  it("should verify all social links", () => {
    data.socialLinks.forEach((link) => {
      FooterPage.verifySocialLink(link.selector, link.domain);
    });
  });
});
