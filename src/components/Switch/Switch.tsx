import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
   label?: ReactNode;
   description?: ReactNode;
   color?: Color;
   size?: Size;
};

/** An on/off toggle. Works like a checkbox: checked, defaultChecked, onChange. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
   (
      { label, description, color = "green", size = "md", id, className, disabled, ...rest },
      ref
   ) => {
      const autoId = useId();
      const inputId = id ?? autoId;
      return (
         <label
            htmlFor={inputId}
            className={cn(
               "nb nb-switch",
               `nb-switch-${size}`,
               colorClass(color),
               disabled && "nb-switch-disabled",
               className
            )}
         >
            <input
               ref={ref}
               id={inputId}
               type="checkbox"
               role="switch"
               disabled={disabled}
               className="nb-switch-input"
               {...rest}
            />
            <span className="nb-switch-track" aria-hidden="true">
               <span className="nb-switch-thumb" />
            </span>
            {(label || description) && (
               <span className="nb-choice-content">
                  {label && <span className="nb-choice-label">{label}</span>}
                  {description && <span className="nb-choice-description">{description}</span>}
               </span>
            )}
         </label>
      );
   }
);

Switch.displayName = "Switch";
