/** The palette every component shares. `neutral` is black and white. */
export type Color =
   "neutral" | "yellow" | "cyan" | "pink" | "lime" | "violet" | "orange" | "red" | "green";

export const COLORS: Color[] = [
   "neutral",
   "yellow",
   "cyan",
   "pink",
   "lime",
   "violet",
   "orange",
   "red",
   "green",
];

export type Size = "sm" | "md" | "lg";

export const SIZES: Size[] = ["sm", "md", "lg"];

export type Shadow = "none" | "sm" | "md" | "lg" | "xl";
