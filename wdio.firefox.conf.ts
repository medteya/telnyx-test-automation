import { config as sharedConfig } from "./wdio.conf.js";

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      browserName: "firefox",
      "moz:firefoxOptions": {
        args: process.env.HEADLESS === "true" ? ["-headless"] : [],
      },
    },
  ],
};
