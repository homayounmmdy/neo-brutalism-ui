import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
   theme: create({
      base: "light",
      brandTitle: "Neo Brutalism UI",
      brandUrl: "https://github.com/homayounmmdy/neo-brutalism-ui",
      brandTarget: "_blank",
      colorPrimary: "#000000",
      colorSecondary: "#eab308",
      appBg: "#fef9c3",
      appContentBg: "#ffffff",
      appBorderColor: "#000000",
      appBorderRadius: 0,
      fontBase: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      textColor: "#000000",
      barBg: "#fde047",
      barTextColor: "#000000",
      barSelectedColor: "#000000",
      inputBorder: "#000000",
      inputBorderRadius: 0,
   }),
});
