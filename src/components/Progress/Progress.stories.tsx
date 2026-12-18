import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Progress } from "./Progress";

const meta = {
   title: "Data/Progress",
   component: Progress,
   args: { value: 64, label: "Uploading", showValue: true },
   argTypes: {
      color: { control: "select", options: COLORS },
      value: { control: { type: "range", min: 0, max: 100 } },
   },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 420 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Striped: Story = { args: { striped: true, color: "lime", label: "Building" } };

export const Sizes: Story = {
   render: () => (
      <div className="sb-stack">
         <Progress size="sm" value={30} color="pink" />
         <Progress size="md" value={55} color="yellow" />
         <Progress size="lg" value={80} color="violet" />
      </div>
   ),
};
