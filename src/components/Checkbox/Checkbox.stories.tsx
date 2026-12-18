import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Checkbox } from "./Checkbox";

const meta = {
   title: "Forms/Checkbox",
   component: Checkbox,
   args: { label: "Remember me" },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDescription: Story = {
   args: {
      label: "Weekly digest",
      description: "A short email every Monday.",
      defaultChecked: true,
      color: "cyan",
   },
};

export const Indeterminate: Story = {
   args: { label: "Select all", indeterminate: true, color: "lime" },
};

export const Disabled: Story = {
   args: { label: "Can't change this", disabled: true, defaultChecked: true },
};

export const Colors: Story = {
   render: () => (
      <div className="sb-row">
         {COLORS.map((color) => (
            <Checkbox key={color} color={color} label={color} defaultChecked />
         ))}
      </div>
   ),
};

export const Sizes: Story = {
   render: () => (
      <div className="sb-row">
         <Checkbox size="sm" label="Small" defaultChecked />
         <Checkbox size="md" label="Medium" defaultChecked />
         <Checkbox size="lg" label="Large" defaultChecked />
      </div>
   ),
};
