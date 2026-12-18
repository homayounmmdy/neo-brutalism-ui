import type { Color } from "./types";

/** Joins class names, skipping empty ones. */
export function cn(...classes: (string | false | null | undefined)[]): string {
   return classes.filter(Boolean).join(" ");
}

/** The class that gives a component its color. */
export const colorClass = (color: Color | undefined): string | undefined =>
   color ? `nb-color-${color}` : undefined;
