import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, Card, Checkbox, Input, RadioGroup, Select } from "../index";

function SignUpForm() {
   const [done, setDone] = useState(false);
   const [error, setError] = useState<string>();

   const submit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      if (String(data.get("password") ?? "").length < 8) {
         setError("Use at least 8 characters.");
         return;
      }
      setError(undefined);
      setDone(true);
   };

   return (
      <Card title="Create your account" shadow="xl" style={{ maxWidth: 460 }}>
         {done ? (
            <Alert color="green" title="Welcome aboard!">
               Check your inbox to confirm your email.
            </Alert>
         ) : (
            <form onSubmit={submit} className="sb-stack" noValidate>
               <Input name="name" label="Name" placeholder="Ada Lovelace" required color="yellow" />
               <Input
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="ada@example.com"
                  required
                  color="yellow"
               />
               <Input
                  name="password"
                  type="password"
                  label="Password"
                  hint="At least 8 characters."
                  error={error}
                  required
                  color="yellow"
               />
               <Select
                  name="role"
                  label="Your role"
                  color="yellow"
                  options={[
                     { value: "dev", label: "Developer" },
                     { value: "design", label: "Designer" },
                     { value: "pm", label: "Product manager" },
                  ]}
               />
               <RadioGroup
                  name="plan"
                  label="Plan"
                  orientation="horizontal"
                  defaultValue="free"
                  color="yellow"
                  options={[
                     { value: "free", label: "Free" },
                     { value: "pro", label: "Pro" },
                  ]}
               />
               <Checkbox name="terms" label="I agree to the terms" color="yellow" />
               <Button type="submit" fullWidth size="lg">
                  Sign up
               </Button>
            </form>
         )}
      </Card>
   );
}

const meta = {
   title: "Examples/Sign-up form",
   component: SignUpForm,
   tags: ["!autodocs"],
} satisfies Meta<typeof SignUpForm>;

export default meta;
export const SignUp: StoryObj<typeof meta> = { name: "Sign-up form" };
