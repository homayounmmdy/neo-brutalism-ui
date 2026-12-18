import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Stat } from "./Stat";

const meta = {
   title: "Data/Stat",
   component: Stat,
   args: { label: "Revenue", value: "$48,920", change: "+12.4%", hint: "vs last month" },
   argTypes: { color: { control: "select", options: COLORS } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 280 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dashboard: Story = {
   decorators: [
      (Story) => (
         <div style={{ maxWidth: "none" }}>
            <Story />
         </div>
      ),
   ],
   render: () => (
      <div className="sb-grid">
         <Stat label="Revenue" value="$48.9k" change="+12.4%" color="lime" />
         <Stat label="Active users" value="2,310" change="+8%" color="cyan" />
         <Stat label="Churn" value="1.9%" change="-0.4%" color="pink" />
         <Stat label="Tickets" value="37" hint="12 urgent" color="yellow" />
      </div>
   ),
};
