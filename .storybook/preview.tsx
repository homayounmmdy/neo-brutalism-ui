import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import type { ReactNode } from "react";
import "../src/styles/index.css";
import "./preview.css";

/** Light / dark from the toolbar: toggles the `dark` class on <html>, as useTheme does. */
function ThemeClass({ dark, children }: { dark: boolean; children: ReactNode }) {
   useEffect(() => {
      document.documentElement.classList.toggle("dark", dark);
   }, [dark]);
   return children;
}

const withTheme: Decorator = (Story, context) => (
   <ThemeClass dark={context.globals.theme === "dark"}>
      <Story />
   </ThemeClass>
);

const preview: Preview = {
   decorators: [withTheme],
   globalTypes: {
      theme: {
         description: "Light or dark mode",
         toolbar: {
            title: "Theme",
            icon: "mirror",
            items: [
               { value: "light", title: "Light", icon: "sun" },
               { value: "dark", title: "Dark", icon: "moon" },
            ],
            dynamicTitle: true,
         },
      },
   },
   initialGlobals: { theme: "light" },
   parameters: {
      layout: "padded",
      controls: { expanded: true, sort: "requiredFirst" },
      a11y: { test: "todo" },
      options: {
         storySort: {
            order: [
               "Introduction",
               "Getting Started",
               "Theming",
               "Components",
               "Forms",
               "Data",
               "Overlays",
               "Examples",
            ],
         },
      },
   },
   tags: ["autodocs"],
};

export default preview;
