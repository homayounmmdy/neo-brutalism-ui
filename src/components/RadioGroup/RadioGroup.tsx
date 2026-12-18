import { useId, useState } from "react";
import type { ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type RadioOption = {
   value: string;
   label: ReactNode;
   description?: ReactNode;
   disabled?: boolean;
};

export type RadioGroupProps = {
   options: RadioOption[];
   /** The chosen value (controlled). */
   value?: string;
   /** The first chosen value (uncontrolled). */
   defaultValue?: string;
   onChange?: (value: string) => void;
   /** Group heading. */
   label?: ReactNode;
   /** Form field name; one is made up when left out. */
   name?: string;
   orientation?: "vertical" | "horizontal";
   color?: Color;
   size?: Size;
   disabled?: boolean;
   className?: string;
};

/** Pick exactly one of a few options. Arrow keys move between them. */
export const RadioGroup = ({
   options,
   value,
   defaultValue,
   onChange,
   label,
   name,
   orientation = "vertical",
   color = "neutral",
   size = "md",
   disabled,
   className,
}: RadioGroupProps) => {
   const autoName = useId();
   const groupName = name ?? autoName;
   const [internal, setInternal] = useState(defaultValue);
   const current = value !== undefined ? value : internal;

   const choose = (next: string) => {
      if (value === undefined) setInternal(next);
      onChange?.(next);
   };

   return (
      <fieldset
         role="radiogroup"
         className={cn("nb nb-choice-group", colorClass(color), className)}
         disabled={disabled}
      >
         {label && <legend className="nb-choice-legend">{label}</legend>}
         <div className={cn("nb-choice-list", `nb-choice-${orientation}`)}>
            {options.map((option) => {
               const id = `${groupName}-${option.value}`;
               return (
                  <label
                     key={option.value}
                     htmlFor={id}
                     className={cn(
                        "nb-radio",
                        `nb-choice-${size}`,
                        (disabled || option.disabled) && "nb-choice-disabled"
                     )}
                  >
                     <input
                        id={id}
                        type="radio"
                        name={groupName}
                        value={option.value}
                        checked={current === option.value}
                        disabled={disabled || option.disabled}
                        onChange={() => choose(option.value)}
                        className="nb-radio-input"
                     />
                     <span className="nb-radio-circle" aria-hidden="true" />
                     <span className="nb-choice-content">
                        <span className="nb-choice-label">{option.label}</span>
                        {option.description && (
                           <span className="nb-choice-description">{option.description}</span>
                        )}
                     </span>
                  </label>
               );
            })}
         </div>
      </fieldset>
   );
};
