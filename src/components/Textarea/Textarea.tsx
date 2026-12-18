import { forwardRef, useId, useState } from "react";
import type { ChangeEvent, ReactNode, TextareaHTMLAttributes } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";
import { Field, fieldDescribedBy } from "../Field/Field";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
   label?: ReactNode;
   hint?: ReactNode;
   error?: ReactNode;
   color?: Color;
   /** Shows "used / maxLength" under the field (needs maxLength). */
   showCount?: boolean;
};

/** A multi-line text field with a label, help text, error and an optional counter. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
   (
      {
         label,
         hint,
         error,
         color = "neutral",
         showCount = false,
         rows = 4,
         id,
         className,
         required,
         onChange,
         ...rest
      },
      ref
   ) => {
      const autoId = useId();
      const textareaId = id ?? autoId;
      const [length, setLength] = useState(String(rest.value ?? rest.defaultValue ?? "").length);
      const count = rest.value !== undefined ? String(rest.value).length : length;
      return (
         <Field
            id={textareaId}
            label={label}
            hint={hint}
            error={error}
            required={required}
            className={colorClass(color)}
         >
            <textarea
               ref={ref}
               id={textareaId}
               rows={rows}
               required={required}
               aria-invalid={error ? true : undefined}
               aria-describedby={fieldDescribedBy(textareaId, hint, error)}
               className={cn("nb-input nb-textarea", className)}
               onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
                  setLength(event.target.value.length);
                  onChange?.(event);
               }}
               {...rest}
            />
            {showCount && rest.maxLength !== undefined && (
               <span className="nb-textarea-counter" aria-live="polite">
                  {count} / {rest.maxLength}
               </span>
            )}
         </Field>
      );
   }
);

Textarea.displayName = "Textarea";
