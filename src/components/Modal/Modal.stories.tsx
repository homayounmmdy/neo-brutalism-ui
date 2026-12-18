import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { COLORS } from "../../lib/types";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import { Modal } from "./Modal";
import type { ModalProps } from "./Modal";

function ModalDemo(args: ModalProps) {
   const [open, setOpen] = useState(false);
   const close = () => {
      setOpen(false);
      args.onClose();
   };
   return (
      <>
         <Button onClick={() => setOpen(true)}>Open modal</Button>
         <Modal
            {...args}
            open={open}
            onClose={close}
            footer={
               <>
                  <Button size="sm" variant="outline" onClick={close}>
                     Cancel
                  </Button>
                  <Button size="sm" color="lime" onClick={close}>
                     Save
                  </Button>
               </>
            }
         />
      </>
   );
}

const meta = {
   title: "Overlays/Modal",
   component: Modal,
   args: {
      open: false,
      onClose: fn(),
      title: "Rename project",
      children: <Input label="Project name" defaultValue="Neo dashboard" />,
   },
   argTypes: { color: { control: "select", options: COLORS }, open: { control: false } },
   render: (args) => <ModalDemo {...args} />,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Danger: Story = {
   args: {
      color: "red",
      size: "sm",
      title: "Delete project?",
      children: "This can't be undone. All files go with it.",
   },
};

export const Large: Story = {
   args: {
      size: "lg",
      color: "cyan",
      title: "Terms",
      children:
         "Long content scrolls inside the dialog while the page behind it stays put. Press Esc or click outside to close.",
   },
};
