import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { CheckboxGroup } from "./CheckboxGroup";

const options = [
   { value: "email", label: "Email", description: "Receipts and account news" },
   { value: "sms", label: "SMS", description: "Only for security codes" },
   { value: "push", label: "Push", description: "Mentions and replies" },
   { value: "fax", label: "Fax", disabled: true },
];

const meta = {
   title: "Forms/CheckboxGroup",
   component: CheckboxGroup,
   args: { label: "Notifications", options, defaultValue: ["email"] },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const SelectAll: Story = { args: { showSelectAll: true, color: "pink" } };

export const Horizontal: Story = {
   args: {
      orientation: "horizontal",
      label: "Days",
      options: ["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => ({ value: d, label: d })),
      defaultValue: ["Mon", "Wed"],
      color: "lime",
   },
};
