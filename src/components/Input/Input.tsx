import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";
import { Field, fieldDescribedBy } from "../Field/Field";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
   label?: ReactNode;
   hint?: ReactNode;
   /** Error text; also marks the input invalid. */
   error?: ReactNode;
   /** Color of the focus ring. */
   color?: Color;
   size?: Size;
};

/** A text field with a label, help text and error message built in. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
   (
      { label, hint, error, color = "neutral", size = "md", id, className, required, ...rest },
      ref
   ) => {
      const autoId = useId();
      const inputId = id ?? autoId;
      return (
         <Field
            id={inputId}
            label={label}
            hint={hint}
            error={error}
            required={required}
            className={colorClass(color)}
         >
            <input
               ref={ref}
               id={inputId}
               required={required}
               aria-invalid={error ? true : undefined}
               aria-describedby={fieldDescribedBy(inputId, hint, error)}
               className={cn("nb-input", size !== "md" && `nb-input-${size}`, className)}
               {...rest}
            />
         </Field>
      );
   }
);

Input.displayName = "Input";
