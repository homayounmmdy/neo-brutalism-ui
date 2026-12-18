import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Tabs } from "./Tabs";

const items = [
   { value: "overview", label: "Overview", content: "A quick look at how the project is going." },
   { value: "activity", label: "Activity", content: "12 commits and 3 pull requests this week." },
   { value: "settings", label: "Settings", content: "Rename, archive or transfer the project." },
   { value: "billing", label: "Billing", content: "Only owners can see this.", disabled: true },
];

const meta = {
   title: "Components/Tabs",
   component: Tabs,
   args: { items, label: "Project" },
   argTypes: { color: { control: "select", options: COLORS } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 560 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const StartOnSecond: Story = { args: { defaultValue: "activity", color: "cyan" } };

export const Pink: Story = { args: { color: "pink" } };
