import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeToggle } from "./ThemeToggle";

const meta = {
   title: "Components/ThemeToggle",
   component: ThemeToggle,
   parameters: {
      docs: {
         description: {
            component:
               "Switches the whole page between light and dark by toggling the `dark` class on `<html>`. The choice is saved. Use the `useTheme` hook to build your own switch.",
         },
      },
   },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
