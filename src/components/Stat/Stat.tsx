import type { HTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type StatProps = HTMLAttributes<HTMLDivElement> & {
   /** What the number is. */
   label: ReactNode;
   /** The number itself. */
   value: ReactNode;
   /** A change, like "+12%"; green when it starts with +, red with -. */
   change?: string;
   /** Short text under the value. */
   hint?: ReactNode;
   color?: Color;
};

/** One key number for a dashboard. */
export const Stat = ({
   label,
   value,
   change,
   hint,
   color = "lime",
   className,
   children,
   ...rest
}: StatProps) => {
   const trend = change?.trim().startsWith("-")
      ? "down"
      : change?.trim().startsWith("+")
        ? "up"
        : undefined;
   return (
      <div className={cn("nb nb-stat", colorClass(color), className)} {...rest}>
         <div className="nb-stat-label">{label}</div>
         <div className="nb-stat-value">{value}</div>
         {(change || hint) && (
            <div className="nb-stat-foot">
               {change && (
                  <span className={cn("nb-stat-change", trend && `nb-stat-${trend}`)}>
                     {change}
                  </span>
               )}
               {hint && <span className="nb-stat-hint">{hint}</span>}
            </div>
         )}
         {children}
      </div>
   );
};
