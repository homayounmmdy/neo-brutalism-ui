import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
   stories: ["../src/docs/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
   addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
   framework: "@storybook/react-vite",
   core: { disableTelemetry: true },
   async viteFinal(config, { configType }) {
      config.plugins = [...(config.plugins ?? []), tailwindcss()];
      // Served from https://homayounmmdy.github.io/neo-brutalism-ui/
      if (configType === "PRODUCTION") config.base = "/neo-brutalism-ui/";
      return config;
   },
};

export default config;
