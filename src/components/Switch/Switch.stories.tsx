import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Switch } from "./Switch";

const meta = {
   title: "Forms/Switch",
   component: Switch,
   args: { label: "Airplane mode" },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const On: Story = {
   args: {
      defaultChecked: true,
      label: "Notifications",
      description: "Get a ping for every reply.",
   },
};

export const Sizes: Story = {
   render: () => (
      <div className="sb-row">
         <Switch size="sm" label="Small" defaultChecked />
         <Switch size="md" label="Medium" defaultChecked />
         <Switch size="lg" label="Large" defaultChecked />
      </div>
   ),
};

export const Colors: Story = {
   render: () => (
      <div className="sb-row">
         {COLORS.slice(1).map((color) => (
            <Switch key={color} color={color} label={color} defaultChecked />
         ))}
      </div>
   ),
};

export const Disabled: Story = { args: { disabled: true, label: "Locked by your admin" } };
