import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Card } from "./Card";

const meta = {
   title: "Components/Card",
   component: Card,
   args: {
      title: "Weekly report",
      children: "Sales are up 24% on last week. Three new customers signed this morning.",
   },
   argTypes: { color: { control: "select", options: COLORS }, footer: { control: false } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 420 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithFooter: Story = {
   args: {
      footer: (
         <>
            <Button size="sm" color="lime">
               Open
            </Button>
            <Button size="sm" variant="outline">
               Share
            </Button>
         </>
      ),
   },
};

export const Colored: Story = {
   args: { color: "pink", title: "Pro plan", children: "Unlimited projects, priority support." },
};

export const Interactive: Story = {
   args: {
      interactive: true,
      title: "Hover me",
      children: "The card lifts, like it wants to be clicked.",
   },
};

export const Shadows: Story = {
   decorators: [
      (Story) => (
         <div style={{ maxWidth: "none" }}>
            <Story />
         </div>
      ),
   ],
   render: () => (
      <div className="sb-row" style={{ alignItems: "stretch" }}>
         {(["none", "sm", "md", "lg", "xl"] as const).map((shadow) => (
            <Card key={shadow} shadow={shadow} padding="sm" style={{ width: 120 }}>
               <Badge color="neutral">{shadow}</Badge>
            </Card>
         ))}
      </div>
   ),
};
