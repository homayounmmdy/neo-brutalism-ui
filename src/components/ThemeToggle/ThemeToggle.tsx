import type { ButtonHTMLAttributes } from "react";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../lib/cn";

const Sun = () => (
   <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
   >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
   </svg>
);

const Moon = () => (
   <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
   >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
   </svg>
);

export type ThemeToggleProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick">;

/** Switches between light and dark mode (uses useTheme). */
export const ThemeToggle = ({ className, ...rest }: ThemeToggleProps) => {
   const { theme, toggleTheme } = useTheme();
   const dark = theme === "dark";
   return (
      <button
         type="button"
         onClick={toggleTheme}
         aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
         aria-pressed={dark}
         className={cn(
            "nb nb-theme-toggle",
            dark ? "nb-color-violet" : "nb-color-yellow",
            className
         )}
         {...rest}
      >
         <span className={cn("nb-theme-icon", dark && "nb-theme-icon-on")}>
            <Moon />
         </span>
         <span className={cn("nb-theme-icon", !dark && "nb-theme-icon-on")}>
            <Sun />
         </span>
      </button>
   );
};
