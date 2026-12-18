import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { COLORS } from "../../lib/types";
import { Button } from "./Button";

const Arrow = () => (
   <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
   >
      <path d="M5 12h14M13 6l6 6-6 6" />
   </svg>
);

const meta = {
   title: "Components/Button",
   component: Button,
   args: { children: "Click me", onClick: fn() },
   argTypes: {
      color: { control: "select", options: COLORS },
      startIcon: { control: false },
      endIcon: { control: false },
   },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
   render: (args) => (
      <div className="sb-row">
         {COLORS.map((color) => (
            <Button key={color} {...args} color={color}>
               {color}
            </Button>
         ))}
      </div>
   ),
};

export const Sizes: Story = {
   render: (args) => (
      <div className="sb-row">
         <Button {...args} size="sm">
            Small
         </Button>
         <Button {...args} size="md">
            Medium
         </Button>
         <Button {...args} size="lg">
            Large
         </Button>
         <Button {...args} size="xl">
            Extra large
         </Button>
      </div>
   ),
};

export const Outline: Story = {
   render: (args) => (
      <div className="sb-row">
         {COLORS.slice(1, 6).map((color) => (
            <Button key={color} {...args} variant="outline" color={color}>
               Hover me
            </Button>
         ))}
      </div>
   ),
};

export const WithIcons: Story = {
   args: { children: "Continue", endIcon: <Arrow />, color: "cyan" },
};

export const Loading: Story = { args: { children: "Saving", loading: true, color: "lime" } };

export const Disabled: Story = { args: { children: "Not now", disabled: true } };

export const FullWidth: Story = {
   args: { children: "Sign up", fullWidth: true, color: "pink" },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 360 }}>
            <Story />
         </div>
      ),
   ],
};
