import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Badge } from "./Badge";

const meta = {
   title: "Components/Badge",
   component: Badge,
   args: { children: "New" },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
   render: (args) => (
      <div className="sb-row">
         {COLORS.map((color) => (
            <Badge key={color} {...args} color={color}>
               {color}
            </Badge>
         ))}
      </div>
   ),
};

export const Sizes: Story = {
   render: (args) => (
      <div className="sb-row">
         <Badge {...args} size="sm">
            Small
         </Badge>
         <Badge {...args} size="md">
            Medium
         </Badge>
         <Badge {...args} size="lg">
            Large
         </Badge>
      </div>
   ),
};

export const Statuses: Story = {
   render: () => (
      <div className="sb-row">
         <Badge color="green">Paid</Badge>
         <Badge color="yellow">Pending</Badge>
         <Badge color="red">Overdue</Badge>
         <Badge color="neutral">Draft</Badge>
      </div>
   ),
};
