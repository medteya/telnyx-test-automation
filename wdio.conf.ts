import type { Options } from "@wdio/types";

export const config: WebdriverIO.Config = {
  specs: ["./test/specs/**/*.ts"],
  exclude: [],
  maxInstances: 1,

  capabilities: [
    {
      browserName: "chrome",
      "goog:chromeOptions": {
        binary: "/usr/bin/chromium",
        args: [
          "--headless=new",
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu",
          "--window-size=1920,1080",
        ],
      },
    },
  ],

  services: [],
  logLevel: "info",
  bail: 0,
  baseUrl: "https://telnyx.com",
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  framework: "mocha",
  reporters: [
    "spec",
    [
      "allure",
      {
        outputDir: "allure-results",
      },
    ],
  ],
  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },

  afterTest: async function (_test, _context, result) {
    if (result.error) {
      console.log(`Test failed with error: ${result.error.message}`);
      await browser.takeScreenshot();
    }
  },
};
