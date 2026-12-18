import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { COLORS } from "../../lib/types";
import { Select } from "./Select";

const fruits = [
   { value: "apple", label: "Apple" },
   { value: "banana", label: "Banana" },
   { value: "cherry", label: "Cherry" },
   { value: "durian", label: "Durian", disabled: true },
   { value: "mango", label: "Mango" },
];

const grouped = [
   {
      label: "Frontend",
      options: [
         { value: "react", label: "React" },
         { value: "vue", label: "Vue" },
         { value: "svelte", label: "Svelte" },
      ],
   },
   {
      label: "Backend",
      options: [
         { value: "node", label: "Node.js" },
         { value: "go", label: "Go" },
         { value: "rust", label: "Rust" },
      ],
   },
];

const meta = {
   title: "Forms/Select",
   component: Select,
   args: { label: "Favorite fruit", options: fruits, placeholder: "Pick one" },
   argTypes: { color: { control: "select", options: COLORS } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 340, minHeight: 360 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Multiple: Story = {
   args: { label: "Toppings", multiple: true, color: "pink", placeholder: "Pick a few" },
};

export const Groups: Story = { args: { label: "Stack", options: grouped, color: "cyan" } };

export const WithError: Story = { args: { error: "Choose a fruit to continue.", required: true } };

export const Disabled: Story = { args: { disabled: true } };

function ControlledDemo() {
   const [value, setValue] = useState<string | string[]>("banana");
   return (
      <div className="sb-stack">
         <Select
            label="Controlled"
            options={fruits}
            value={value}
            onChange={setValue}
            color="lime"
         />
         <code>value: {JSON.stringify(value)}</code>
      </div>
   );
}

export const Controlled: Story = { render: () => <ControlledDemo /> };
