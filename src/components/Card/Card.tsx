import type { HTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Shadow } from "../../lib/types";

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
   /** Background color; `neutral` is the page surface. */
   color?: Color;
   shadow?: Shadow;
   /** Inner spacing. */
   padding?: "none" | "sm" | "md" | "lg";
   /** Heading at the top of the card. */
   title?: ReactNode;
   /** Content at the bottom, like actions. */
   footer?: ReactNode;
   /** Lifts on hover, for clickable cards. */
   interactive?: boolean;
};

/** A framed surface that groups related content. */
export const Card = ({
   color = "neutral",
   shadow = "lg",
   padding = "md",
   title,
   footer,
   interactive = false,
   className,
   children,
   ...rest
}: CardProps) => (
   <div
      className={cn(
         "nb nb-card",
         `nb-card-shadow-${shadow}`,
         `nb-card-pad-${padding}`,
         color !== "neutral" && "nb-card-filled",
         interactive && "nb-card-interactive",
         colorClass(color),
         className
      )}
      {...rest}
   >
      {title && <div className="nb-card-title">{title}</div>}
      {children}
      {footer && <div className="nb-card-footer">{footer}</div>}
   </div>
);
