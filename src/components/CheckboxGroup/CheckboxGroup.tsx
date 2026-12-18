import { useId, useState } from "react";
import type { ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";
import { Checkbox } from "../Checkbox/Checkbox";

export type CheckboxGroupOption = {
   value: string;
   label: ReactNode;
   description?: ReactNode;
   disabled?: boolean;
};

export type CheckboxGroupProps = {
   options: CheckboxGroupOption[];
   /** Checked values (controlled). */
   value?: string[];
   /** Checked at first (uncontrolled). */
   defaultValue?: string[];
   onChange?: (value: string[]) => void;
   /** Group heading. */
   label?: ReactNode;
   orientation?: "vertical" | "horizontal";
   /** Adds a "Select all" box that also shows the in-between state. */
   showSelectAll?: boolean;
   selectAllLabel?: ReactNode;
   color?: Color;
   size?: Size;
   disabled?: boolean;
   name?: string;
   id?: string;
   className?: string;
};

/** A list of checkboxes with an optional select-all. */
export const CheckboxGroup = ({
   color = "neutral",
   label,
   options,
   value,
   defaultValue,
   onChange,
   orientation = "vertical",
   showSelectAll = false,
   selectAllLabel = "Select all",
   size,
   disabled,
   name,
   id,
   className,
}: CheckboxGroupProps) => {
   const autoId = useId();
   const groupId = id ?? autoId;
   const isControlled = value !== undefined;
   const [internal, setInternal] = useState<string[]>(defaultValue ?? []);
   const current = isControlled ? value! : internal;

   const update = (next: string[]) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
   };

   const toggle = (v: string) => {
      update(current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);
   };

   const enabledValues = options.filter((o) => !o.disabled).map((o) => o.value);
   const allChecked = enabledValues.length > 0 && enabledValues.every((v) => current.includes(v));
   const someChecked = current.length > 0 && !allChecked;

   const toggleAll = () => update(allChecked ? [] : enabledValues);

   return (
      <fieldset id={groupId} className={cn("nb nb-choice-group", colorClass(color), className)}>
         {label && <legend className="nb-choice-legend">{label}</legend>}

         {showSelectAll && (
            <Checkbox
               color={color}
               label={selectAllLabel}
               size={size}
               disabled={disabled}
               checked={allChecked}
               indeterminate={someChecked}
               onChange={toggleAll}
            />
         )}

         <div className={cn("nb-choice-list", `nb-choice-${orientation}`)}>
            {options.map((opt) => (
               <Checkbox
                  key={opt.value}
                  id={`${groupId}-${opt.value}`}
                  name={name}
                  value={opt.value}
                  label={opt.label}
                  description={opt.description}
                  size={size}
                  disabled={disabled || opt.disabled}
                  color={color}
                  checked={current.includes(opt.value)}
                  onChange={() => toggle(opt.value)}
               />
            ))}
         </div>
      </fieldset>
   );
};
