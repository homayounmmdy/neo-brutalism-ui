import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type FieldErrorProps = HTMLAttributes<HTMLDivElement>;

/** An error message under a form field. */
export const FieldError = ({ className, role = "alert", ...rest }: FieldErrorProps) => (
   <div role={role} className={cn("nb nb-field-error", className)} {...rest} />
);
