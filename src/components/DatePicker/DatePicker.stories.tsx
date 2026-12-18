import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { COLORS } from "../../lib/types";
import type { ComponentType } from "react";
import { DatePicker as Picker } from "./DatePicker";
import type { DateTimeLocalModeProps } from "./DatePicker.types";

// One flat props type for the controls panel (the real props are a union per `type`)
type Args = Omit<DateTimeLocalModeProps, "type"> & {
   type?: "date" | "time" | "datetime-local" | "month" | "week";
};
const DatePicker = Picker as ComponentType<Args>;

const meta = {
   title: "Forms/DatePicker",
   component: DatePicker,
   args: { label: "Start date" },
   argTypes: {
      color: { control: "select", options: COLORS },
      type: { control: "select", options: ["date", "time", "datetime-local", "month", "week"] },
   },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 340, minHeight: 440 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Time: Story = { args: { type: "time", label: "Meeting time", color: "cyan" } };

export const DateAndTime: Story = {
   args: { type: "datetime-local", label: "Deadline", color: "pink" },
};

export const Month: Story = { args: { type: "month", label: "Billing month", color: "lime" } };

export const Week: Story = { args: { type: "week", label: "Sprint week", color: "violet" } };

export const WithLimits: Story = {
   args: {
      label: "Pick a day in 2027",
      min: "2027-01-01",
      max: "2027-12-31",
      hint: "Only 2027 is open.",
      color: "yellow",
   },
};

export const WithError: Story = { args: { error: "Pick a date.", required: true } };

function ControlledDemo() {
   const [value, setValue] = useState("2027-03-14");
   return (
      <div className="sb-stack">
         <DatePicker label="Controlled" value={value} onChange={setValue} color="orange" />
         <code>value: {value || "(empty)"}</code>
      </div>
   );
}

export const Controlled: Story = { render: () => <ControlledDemo /> };
