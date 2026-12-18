import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { FieldError } from "../FieldError/FieldError";

export type FieldProps = {
   /** The id of the control, so the label points at it. */
   id: string;
   label?: ReactNode;
   /** Help text under the control. */
   hint?: ReactNode;
   /** Error text under the control; replaces the hint. */
   error?: ReactNode;
   required?: boolean;
   className?: string;
   children: ReactNode;
};

/** Ids of the hint and error, for aria-describedby. */
export const fieldDescribedBy = (
   id: string,
   hint?: ReactNode,
   error?: ReactNode
): string | undefined => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

/** Label, control, then hint or error: the frame every form field shares. */
export const Field = ({ id, label, hint, error, required, className, children }: FieldProps) => (
   <div className={cn("nb nb-field", className)}>
      {label && (
         <label htmlFor={id} className="nb-label">
            {label}
            {required && (
               <span className="nb-label-required" aria-hidden="true">
                  *
               </span>
            )}
         </label>
      )}
      {children}
      {error ? (
         <FieldError id={`${id}-error`}>{error}</FieldError>
      ) : (
         hint && (
            <p id={`${id}-hint`} className="nb-field-hint">
               {hint}
            </p>
         )
      )}
   </div>
);
