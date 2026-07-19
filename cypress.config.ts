import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createEsbuildPlugin from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  projectId: "z58zgf",
  reporter: "cypress-mochawesome-reporter",
  e2e: {
    baseUrl: "https://telnyx.com",
    includeShadowDom: true,
    viewportWidth: 1920,
    viewportHeight: 1080,
    specPattern: "**/*.feature",

    async setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );

      return config;
    },
  },
});
