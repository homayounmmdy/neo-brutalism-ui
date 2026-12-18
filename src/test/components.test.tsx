import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
   Alert,
   Badge,
   Button,
   Card,
   Checkbox,
   CheckboxGroup,
   Input,
   Modal,
   Progress,
   RadioGroup,
   Stat,
   Switch,
   Table,
   Tabs,
   Textarea,
   Tooltip,
} from "../index";

describe("Button", () => {
   it("renders a button with its color and size", async () => {
      const onClick = vi.fn();
      render(
         <Button color="pink" size="lg" onClick={onClick}>
            Save
         </Button>
      );
      const button = screen.getByRole("button", { name: "Save" });
      expect(button).toHaveClass("nb-button", "nb-color-pink", "nb-button-lg");
      expect(button).toHaveAttribute("type", "button");
      await userEvent.click(button);
      expect(onClick).toHaveBeenCalledOnce();
   });

   it("is busy and blocked while loading", async () => {
      const onClick = vi.fn();
      render(
         <Button loading onClick={onClick}>
            Save
         </Button>
      );
      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
      await userEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
   });
});

describe("Display components", () => {
   it("Badge, Card, Stat and Progress render their content", () => {
      render(
         <>
            <Badge color="lime">New</Badge>
            <Card title="Report" footer={<span>Footer</span>}>
               Body
            </Card>
            <Stat label="Revenue" value="$10" change="-3%" />
            <Progress value={30} max={60} label="Upload" showValue />
         </>
      );
      expect(screen.getByText("New")).toHaveClass("nb-color-lime");
      expect(screen.getByText("Report")).toBeInTheDocument();
      expect(screen.getByText("Footer")).toBeInTheDocument();
      expect(screen.getByText("-3%")).toHaveClass("nb-stat-down");
      expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "30");
      expect(screen.getByText("50%")).toBeInTheDocument();
   });

   it("Alert can be dismissed", async () => {
      const onClose = vi.fn();
      render(
         <Alert title="Saved" onClose={onClose}>
            Done
         </Alert>
      );
      expect(screen.getByRole("alert")).toHaveTextContent("Saved");
      await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
      expect(onClose).toHaveBeenCalledOnce();
   });
});

describe("Form fields", () => {
   it("Input links its label, hint and error", () => {
      const { rerender } = render(<Input label="Email" hint="We never share it" />);
      const input = screen.getByLabelText("Email");
      expect(input).toHaveAccessibleDescription("We never share it");
      expect(input).not.toHaveAttribute("aria-invalid");
      rerender(<Input label="Email" hint="We never share it" error="Wrong email" />);
      expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("Wrong email");
   });

   it("Textarea counts characters", async () => {
      render(<Textarea label="Bio" maxLength={20} showCount />);
      await userEvent.type(screen.getByLabelText("Bio"), "hello");
      expect(screen.getByText("5 / 20")).toBeInTheDocument();
   });

   it("Checkbox supports the indeterminate state", () => {
      render(<Checkbox label="All" indeterminate />);
      expect((screen.getByLabelText("All") as HTMLInputElement).indeterminate).toBe(true);
   });

   it("CheckboxGroup selects all", async () => {
      const onChange = vi.fn();
      render(
         <CheckboxGroup
            label="Days"
            showSelectAll
            onChange={onChange}
            options={[
               { value: "mon", label: "Mon" },
               { value: "tue", label: "Tue" },
               { value: "wed", label: "Wed", disabled: true },
            ]}
         />
      );
      await userEvent.click(screen.getByLabelText("Select all"));
      expect(onChange).toHaveBeenLastCalledWith(["mon", "tue"]);
      expect(screen.getByLabelText("Mon")).toBeChecked();
   });

   it("RadioGroup picks one option", async () => {
      const onChange = vi.fn();
      render(
         <RadioGroup
            label="Plan"
            defaultValue="free"
            onChange={onChange}
            options={[
               { value: "free", label: "Free" },
               { value: "pro", label: "Pro" },
            ]}
         />
      );
      expect(screen.getByLabelText("Free")).toBeChecked();
      await userEvent.click(screen.getByLabelText("Pro"));
      expect(screen.getByLabelText("Pro")).toBeChecked();
      expect(screen.getByLabelText("Free")).not.toBeChecked();
      expect(onChange).toHaveBeenCalledWith("pro");
   });

   it("Switch toggles", async () => {
      render(<Switch label="Wi-Fi" />);
      const toggle = screen.getByRole("switch", { name: "Wi-Fi" });
      expect(toggle).not.toBeChecked();
      await userEvent.click(toggle);
      expect(toggle).toBeChecked();
   });
});

describe("Table", () => {
   const columns = [
      { key: "name", header: "Name" },
      { key: "company.city", header: "City" },
   ];
   const data = [{ id: 1, name: "Ada", company: { city: "London" } }];

   it("renders rows, nested values and states", () => {
      const { rerender } = render(<Table columns={columns} data={data} getRowKey={(r) => r.id} />);
      expect(screen.getByRole("columnheader", { name: "City" })).toBeInTheDocument();
      expect(screen.getByRole("cell", { name: "London" })).toBeInTheDocument();
      rerender(
         <Table
            columns={columns}
            data={[]}
            getRowKey={(r: { id: number }) => r.id}
            emptyMessage="Nothing"
         />
      );
      expect(screen.getByText("Nothing")).toBeInTheDocument();
      rerender(<Table columns={columns} data={data} getRowKey={(r) => r.id} isLoading />);
      expect(screen.getByRole("status")).toBeInTheDocument();
      rerender(
         <Table columns={columns} data={data} getRowKey={(r) => r.id} error={new Error("Boom")} />
      );
      expect(screen.getByRole("alert")).toHaveTextContent("Boom");
   });
});

describe("Tabs", () => {
   const items = [
      { value: "a", label: "First", content: "Panel A" },
      { value: "b", label: "Second", content: "Panel B", disabled: true },
      { value: "c", label: "Third", content: "Panel C" },
   ];

   it("switches panels by click and arrow keys, skipping disabled tabs", async () => {
      render(<Tabs items={items} label="Demo" />);
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
      await userEvent.click(screen.getByRole("tab", { name: "Third" }));
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel C");
      await userEvent.keyboard("{ArrowRight}");
      expect(screen.getByRole("tab", { name: "First" })).toHaveAttribute("aria-selected", "true");
      expect(screen.getByRole("tab", { name: "First" })).toHaveFocus();
   });
});

describe("Modal", () => {
   function Demo({ onClose }: { onClose: () => void }) {
      const [open, setOpen] = useState(false);
      return (
         <>
            <button onClick={() => setOpen(true)}>Open</button>
            <Modal
               open={open}
               title="Confirm"
               onClose={() => {
                  setOpen(false);
                  onClose();
               }}
            >
               <input aria-label="Name" />
            </Modal>
         </>
      );
   }

   it("opens, focuses inside, closes on Esc and gives focus back", async () => {
      const onClose = vi.fn();
      render(<Demo onClose={onClose} />);
      const opener = screen.getByRole("button", { name: "Open" });
      await userEvent.click(opener);
      const dialog = screen.getByRole("dialog", { name: "Confirm" });
      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(dialog.contains(document.activeElement)).toBe(true);
      await userEvent.keyboard("{Escape}");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(onClose).toHaveBeenCalledOnce();
      expect(opener).toHaveFocus();
   });

   it("closes on a backdrop click", async () => {
      const onClose = vi.fn();
      render(<Demo onClose={onClose} />);
      await userEvent.click(screen.getByRole("button", { name: "Open" }));
      await userEvent.click(document.querySelector(".nb-modal-backdrop")!);
      expect(onClose).toHaveBeenCalledOnce();
   });
});

describe("Tooltip", () => {
   it("describes its trigger", () => {
      render(
         <Tooltip content="Copies the link">
            <button>Share</button>
         </Tooltip>
      );
      expect(screen.getByRole("button", { name: "Share" })).toHaveAccessibleDescription(
         "Copies the link"
      );
   });
});
