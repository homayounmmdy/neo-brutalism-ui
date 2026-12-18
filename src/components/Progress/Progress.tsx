import type { HTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type ProgressProps = HTMLAttributes<HTMLDivElement> & {
   /** How far along, from 0 to max. */
   value: number;
   max?: number;
   label?: ReactNode;
   /** Shows the percentage next to the label. */
   showValue?: boolean;
   color?: Color;
   size?: Size;
   /** Moving stripes, for something still in progress. */
   striped?: boolean;
};

/** A bar that shows how much of something is done. */
export const Progress = ({
   value,
   max = 100,
   label,
   showValue = false,
   color = "cyan",
   size = "md",
   striped = false,
   className,
   ...rest
}: ProgressProps) => {
   const percent = Math.round((Math.min(Math.max(value, 0), max) / max) * 100);
   return (
      <div
         className={cn("nb nb-progress", `nb-progress-${size}`, colorClass(color), className)}
         {...rest}
      >
         {(label || showValue) && (
            <div className="nb-progress-head">
               {label && <span>{label}</span>}
               {showValue && <span>{percent}%</span>}
            </div>
         )}
         <div
            className="nb-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={value}
            aria-label={typeof label === "string" ? label : undefined}
         >
            <div
               className={cn("nb-progress-bar", striped && "nb-progress-striped")}
               style={{ width: `${percent}%` }}
            />
         </div>
      </div>
   );
};
