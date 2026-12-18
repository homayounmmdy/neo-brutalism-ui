import type { Meta, StoryObj } from "@storybook/react-vite";
import { FieldError } from "./FieldError";

const meta = {
   title: "Forms/FieldError",
   component: FieldError,
   args: { children: "Password needs at least 8 characters." },
   decorators: [
      (Story) => (
         <div style={{ maxWidth: 380 }}>
            <Story />
         </div>
      ),
   ],
} satisfies Meta<typeof FieldError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
