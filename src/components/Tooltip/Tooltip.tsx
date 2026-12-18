import { cloneElement, isValidElement, useId } from "react";
import type { ReactElement, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type TooltipProps = {
   /** What the tooltip says. */
   content: ReactNode;
   /** The element it explains; it must accept aria-describedby. */
   children: ReactElement<{ "aria-describedby"?: string }>;
   side?: "top" | "bottom" | "left" | "right";
   color?: Color;
   className?: string;
};

/** A short hint that shows on hover and on keyboard focus. */
export const Tooltip = ({
   content,
   children,
   side = "top",
   color = "neutral",
   className,
}: TooltipProps) => {
   const id = useId();
   const trigger = isValidElement(children)
      ? cloneElement(children, { "aria-describedby": id })
      : children;
   return (
      <span className={cn("nb nb-tooltip", `nb-tooltip-${side}`, colorClass(color), className)}>
         {trigger}
         <span role="tooltip" id={id} className="nb-tooltip-bubble">
            {content}
         </span>
      </span>
   );
};
