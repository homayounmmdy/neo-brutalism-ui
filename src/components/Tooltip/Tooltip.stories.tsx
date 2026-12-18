import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Button } from "../Button/Button";
import { Tooltip } from "./Tooltip";

const meta = {
   title: "Overlays/Tooltip",
   component: Tooltip,
   args: { content: "Copies the link", children: <Button size="sm">Share</Button> },
   argTypes: { color: { control: "select", options: COLORS }, children: { control: false } },
   decorators: [
      (Story) => (
         <div style={{ padding: "4rem 6rem" }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sides: Story = {
   render: () => (
      <div className="sb-row" style={{ gap: "3rem" }}>
         {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Tooltip key={side} side={side} content={`On the ${side}`} color="yellow">
               <Button size="sm" variant="outline">
                  {side}
               </Button>
            </Tooltip>
         ))}
      </div>
   ),
};
