import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Input } from "./Input";

const meta = {
   title: "Forms/Input",
   component: Input,
   args: { label: "Email", placeholder: "you@example.com", type: "email" },
   argTypes: { color: { control: "select", options: COLORS } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 380 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithHint: Story = { args: { hint: "We never share it." } };

export const WithError: Story = {
   args: { defaultValue: "you@", error: "That email is missing its domain." },
};

export const Required: Story = {
   args: { label: "Full name", placeholder: "Ada Lovelace", required: true, type: "text" },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "locked@example.com" } };

export const Sizes: Story = {
   render: (args) => (
      <div className="sb-stack">
         <Input {...args} size="sm" label="Small" />
         <Input {...args} size="md" label="Medium" />
         <Input {...args} size="lg" label="Large" />
      </div>
   ),
};

export const FocusColors: Story = {
   render: () => (
      <div className="sb-stack">
         {COLORS.slice(1, 6).map((color) => (
            <Input
               key={color}
               color={color}
               label={`${color} focus`}
               placeholder="Click to focus"
            />
         ))}
      </div>
   ),
};
