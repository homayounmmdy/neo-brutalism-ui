import type { HTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
   color?: Color;
   /** Bold first line. */
   title?: ReactNode;
   /** Icon on the left. */
   icon?: ReactNode;
   /** Shows a close button that calls this. */
   onClose?: () => void;
   /** Label of the close button, for screen readers. */
   closeLabel?: string;
};

/** A message that stands out: success, warning, error or info. */
export const Alert = ({
   color = "yellow",
   title,
   icon,
   onClose,
   closeLabel = "Dismiss",
   className,
   children,
   role = "alert",
   ...rest
}: AlertProps) => (
   <div role={role} className={cn("nb nb-alert", colorClass(color), className)} {...rest}>
      {icon && <span className="nb-alert-icon">{icon}</span>}
      <div className="nb-alert-body">
         {title && <div className="nb-alert-title">{title}</div>}
         {children && <div className="nb-alert-text">{children}</div>}
      </div>
      {onClose && (
         <button type="button" onClick={onClose} aria-label={closeLabel} className="nb-alert-close">
            ×
         </button>
      )}
   </div>
);
