import type { HTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color, Size } from "../../lib/types";

export type SectionHeaderProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
   title: ReactNode;
   /** Smaller text under the title. */
   subtitle?: ReactNode;
   size?: Size;
   /** Color of the underline bar. */
   color?: Color;
   /** The heading level. */
   as?: "h1" | "h2" | "h3" | "h4";
};

/** A big uppercase heading with a bar that grows on hover. */
export const SectionHeader = ({
   title,
   subtitle,
   size = "md",
   color = "neutral",
   as: Heading = "h2",
   className,
   ...rest
}: SectionHeaderProps) => (
   <header
      className={cn(
         "nb nb-section-header",
         `nb-section-header-${size}`,
         color === "neutral" ? "nb-section-header-neutral" : colorClass(color),
         className
      )}
      {...rest}
   >
      <Heading className="nb-section-header-title">{title}</Heading>
      <div className="nb-section-header-bar" aria-hidden="true" />
      {subtitle && <p className="nb-section-header-subtitle">{subtitle}</p>}
   </header>
);
