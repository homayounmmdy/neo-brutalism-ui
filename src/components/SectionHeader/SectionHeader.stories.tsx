import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { SectionHeader } from "./SectionHeader";

const meta = {
   title: "Components/SectionHeader",
   component: SectionHeader,
   args: { title: "Our work", subtitle: "Hover the title: the bar runs across." },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
   render: () => (
      <div className="sb-stack" style={{ maxWidth: "none" }}>
         <SectionHeader size="sm" title="Small" />
         <SectionHeader size="md" title="Medium" />
         <SectionHeader size="lg" title="Large" />
      </div>
   ),
};

export const Colored: Story = { args: { color: "pink", title: "Pricing" } };
