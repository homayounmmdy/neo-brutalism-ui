import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Textarea } from "./Textarea";

const meta = {
   title: "Forms/Textarea",
   component: Textarea,
   args: { label: "Message", placeholder: "Tell us what you think…" },
   argTypes: { color: { control: "select", options: COLORS } },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 440 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithCounter: Story = {
   args: { maxLength: 140, showCount: true, color: "cyan", hint: "Keep it short." },
};

export const WithError: Story = {
   args: { error: "Please write at least 20 characters.", defaultValue: "Too short" },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "Read only for now." } };
