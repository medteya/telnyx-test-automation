import { config as sharedConfig } from "./wdio.conf.js";

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      browserName: "MicrosoftEdge",
      "ms:edgeOptions": {
        args:
          process.env.HEADLESS === "true"
            ? ["--headless", "--disable-gpu", "--window-size=1920,1080"]
            : ["--start-maximized"],
      },
    },
  ],
};
