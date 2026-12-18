import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { RadioGroup } from "./RadioGroup";

const plans = [
   { value: "free", label: "Free", description: "1 project, community support" },
   { value: "pro", label: "Pro · $12/mo", description: "Unlimited projects" },
   { value: "team", label: "Team · $40/mo", description: "Shared workspaces and roles" },
   { value: "enterprise", label: "Enterprise", description: "Talk to sales", disabled: true },
];

const meta = {
   title: "Forms/RadioGroup",
   component: RadioGroup,
   args: { label: "Plan", options: plans, defaultValue: "pro" },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colored: Story = { args: { color: "violet" } };

export const Horizontal: Story = {
   args: {
      label: "Size",
      orientation: "horizontal",
      options: ["S", "M", "L", "XL"].map((s) => ({ value: s, label: s })),
      defaultValue: "M",
      color: "orange",
   },
};
