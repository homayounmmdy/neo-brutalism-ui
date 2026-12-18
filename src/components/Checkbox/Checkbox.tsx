import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
   label?: ReactNode;
   description?: ReactNode;
   /** The "some but not all" state, for a select-all box. */
   indeterminate?: boolean;
   color?: Color;
   size?: Size;
};

const CheckIcon = () => (
   <svg
      className="nb-checkbox-check"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
   >
      <path d="M20 6L9 17l-5-5" />
   </svg>
);

/** A checkbox with a label, a description and an indeterminate state. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
   (
      {
         color = "neutral",
         label,
         description,
         indeterminate,
         size = "md",
         className,
         id,
         disabled,
         ...rest
      },
      ref
   ) => {
      const internalRef = useRef<HTMLInputElement>(null);
      useImperativeHandle(ref, () => internalRef.current as HTMLInputElement, []);

      // `indeterminate` can only be set imperatively.
      useEffect(() => {
         if (internalRef.current) internalRef.current.indeterminate = !!indeterminate;
      }, [indeterminate]);

      const autoId = useId();
      const inputId = id ?? autoId;

      return (
         <label
            htmlFor={inputId}
            className={cn("nb nb-checkbox", colorClass(color), className)}
            data-size={size}
            data-disabled={disabled ? "true" : undefined}
         >
            <input
               ref={internalRef}
               type="checkbox"
               id={inputId}
               disabled={disabled}
               className="nb-checkbox-input"
               {...rest}
            />
            <span className="nb-checkbox-box" aria-hidden="true">
               <CheckIcon />
               <span className="nb-checkbox-dash" />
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

Checkbox.displayName = "Checkbox";
