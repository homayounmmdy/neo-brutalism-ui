import type { HTMLAttributes } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
   color?: Color;
   size?: Size;
};

/** A small label for a status, a count or a tag. */
export const Badge = ({ color = "yellow", size = "md", className, ...rest }: BadgeProps) => (
   <span
      className={cn("nb nb-badge", `nb-badge-${size}`, colorClass(color), className)}
      {...rest}
   />
);
