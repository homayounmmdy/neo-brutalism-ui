import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
   /** Fill color. */
   color?: Color;
   size?: "sm" | "md" | "lg" | "xl";
   /** `solid` is filled with the color; `outline` is white with a colored hover. */
   variant?: "solid" | "outline";
   /** Shows a spinner and blocks clicks. */
   loading?: boolean;
   /** Stretches to the width of its container. */
   fullWidth?: boolean;
   /** Icon before the label. */
   startIcon?: ReactNode;
   /** Icon after the label. */
   endIcon?: ReactNode;
};

/** The main call to action: thick border, hard shadow, presses down on click. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
   (
      {
         color = "yellow",
         size = "md",
         variant = "solid",
         loading = false,
         fullWidth = false,
         startIcon,
         endIcon,
         className,
         children,
         disabled,
         type = "button",
         ...rest
      },
      ref
   ) => (
      <button
         ref={ref}
         type={type}
         className={cn(
            "nb nb-button",
            `nb-button-${size}`,
            `nb-button-${variant}`,
            colorClass(color),
            fullWidth && "nb-button-full",
            loading && "nb-button-loading",
            className
         )}
         disabled={disabled || loading}
         aria-busy={loading || undefined}
         {...rest}
      >
         {loading && <span className="nb-spinner" aria-hidden="true" />}
         {!loading && startIcon && <span className="nb-button-icon">{startIcon}</span>}
         {children}
         {endIcon && <span className="nb-button-icon">{endIcon}</span>}
      </button>
   )
);

Button.displayName = "Button";
