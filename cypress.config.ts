import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "z58zgf",
  reporter: "cypress-mochawesome-reporter",
  e2e: {
    baseUrl: "https://telnyx.com",
    includeShadowDom: true,
    viewportWidth: 1920,
    viewportHeight: 1080,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
    },
  },
});
