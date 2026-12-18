import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { COLORS } from "../../lib/types";
import { Button } from "../Button/Button";
import { Alert } from "./Alert";
import type { AlertProps } from "./Alert";

const Info = () => (
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
   </svg>
);

const meta = {
   title: "Components/Alert",
   component: Alert,
   args: { title: "Heads up!", children: "Your trial ends in 3 days." },
   argTypes: { color: { control: "select", options: COLORS }, icon: { control: false } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 520 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Kinds: Story = {
   render: () => (
      <div className="sb-stack" style={{ maxWidth: "none" }}>
         <Alert color="green" title="Saved">
            Your changes are live.
         </Alert>
         <Alert color="cyan" title="Did you know?" icon={<Info />}>
            You can press / to search.
         </Alert>
         <Alert color="yellow" title="Check this">
            Your card expires next month.
         </Alert>
         <Alert color="red" title="Payment failed">
            We couldn't charge your card. Try another one.
         </Alert>
      </div>
   ),
};

function DismissibleDemo(args: AlertProps) {
   const [open, setOpen] = useState(true);
   return open ? (
      <Alert {...args} onClose={() => setOpen(false)} />
   ) : (
      <Button size="sm" onClick={() => setOpen(true)}>
         Show again
      </Button>
   );
}

export const Dismissible: Story = {
   args: { onClose: fn() },
   render: (args) => <DismissibleDemo {...args} />,
};

export const AllColors: Story = {
   render: () => (
      <div className="sb-stack" style={{ maxWidth: "none" }}>
         {COLORS.map((color) => (
            <Alert key={color} color={color}>
               {color}
            </Alert>
         ))}
      </div>
   ),
};
