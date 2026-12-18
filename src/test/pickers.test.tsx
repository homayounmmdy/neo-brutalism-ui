import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, Select, ThemeToggle } from "../index";

const fruits = [
   { value: "apple", label: "Apple" },
   { value: "banana", label: "Banana" },
   { value: "cherry", label: "Cherry", disabled: true },
];

describe("Select", () => {
   it("picks one option with the mouse", async () => {
      const onChange = vi.fn();
      render(<Select label="Fruit" options={fruits} onChange={onChange} />);
      const trigger = screen.getByLabelText("Fruit");
      await userEvent.click(trigger);
      await userEvent.click(screen.getByRole("option", { name: "Banana" }));
      expect(onChange).toHaveBeenCalledWith("banana");
      expect(trigger).toHaveTextContent("Banana");
   });

   it("picks several when multiple, and submits them", async () => {
      const onChange = vi.fn();
      const { container } = render(
         <Select label="Fruit" name="fruit" multiple options={fruits} onChange={onChange} />
      );
      await userEvent.click(screen.getByLabelText("Fruit"));
      await userEvent.click(screen.getByRole("option", { name: "Apple" }));
      await userEvent.click(screen.getByRole("option", { name: "Banana" }));
      expect(onChange).toHaveBeenLastCalledWith(["apple", "banana"]);
      expect(container.querySelectorAll('input[type="hidden"][name="fruit"]')).toHaveLength(2);
   });

   it("ignores disabled options", async () => {
      const onChange = vi.fn();
      render(<Select label="Fruit" options={fruits} onChange={onChange} />);
      await userEvent.click(screen.getByLabelText("Fruit"));
      await userEvent.click(screen.getByRole("option", { name: "Cherry" }));
      expect(onChange).not.toHaveBeenCalled();
   });

   it("shows its error", () => {
      render(<Select label="Fruit" options={fruits} error="Pick one" />);
      expect(screen.getByLabelText("Fruit")).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByLabelText("Fruit")).toHaveAccessibleDescription("Pick one");
   });
});

describe("DatePicker", () => {
   it("opens a calendar and picks a day", async () => {
      const onChange = vi.fn();
      render(<DatePicker label="Day" value="2027-03-10" onChange={onChange} />);
      const trigger = screen.getByLabelText("Day");
      expect(trigger).toHaveAttribute("type", "button");
      await userEvent.click(trigger);
      const dialog = screen.getByRole("dialog");
      await userEvent.click(
         within(dialog).getByRole("button", { name: /March 14, 2027|14 March 2027|2027-03-14/ })
      );
      expect(onChange).toHaveBeenCalledWith("2027-03-14");
   });

   it("is a plain button that never submits a form, in every mode", () => {
      for (const type of ["time", "month", "week", "datetime-local"] as const) {
         const { unmount } = render(<DatePicker type={type} label={type} />);
         expect(screen.getByLabelText(type)).toHaveAttribute("type", "button");
         unmount();
      }
   });
});

describe("ThemeToggle", () => {
   it("toggles the dark class on <html> and remembers it", async () => {
      localStorage.clear();
      document.documentElement.classList.remove("dark");
      render(<ThemeToggle />);
      await userEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
      expect(document.documentElement).toHaveClass("dark");
      expect(localStorage.getItem("nb-theme")).toBe("dark");
      await userEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
      expect(document.documentElement).not.toHaveClass("dark");
   });
});
