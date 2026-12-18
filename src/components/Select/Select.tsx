import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";
import { fieldDescribedBy } from "../Field/Field";
import { FieldError } from "../FieldError/FieldError";

export type SelectOption = {
   value: string;
   label: string;
   disabled?: boolean;
};

export type SelectOptionGroup = {
   label: string;
   options: SelectOption[];
};

export type SelectProps = {
   /** Options, or groups of options. */
   options: (SelectOption | SelectOptionGroup)[];
   label?: ReactNode;
   hint?: ReactNode;
   error?: ReactNode;
   placeholder?: string;
   /** Lets the user pick several; value is then an array. */
   multiple?: boolean;
   /** The chosen value(s) (controlled). */
   value?: string | string[];
   onChange?: (value: string | string[]) => void;
   /** Accent color of the list and the focus ring. */
   color?: Color;
   disabled?: boolean;
   required?: boolean;
   id?: string;
   /** Form field name; adds hidden inputs so the value is submitted. */
   name?: string;
   /** Height of the list before it scrolls, in pixels. */
   maxHeight?: number;
} & Omit<
   ButtonHTMLAttributes<HTMLButtonElement>,
   "value" | "onChange" | "type" | "disabled" | "children" | "onClick" | "color"
>;

const isGroup = (x: SelectOption | SelectOptionGroup): x is SelectOptionGroup =>
   Array.isArray((x as SelectOptionGroup).options);

const flatten = (opts: (SelectOption | SelectOptionGroup)[]): SelectOption[] =>
   opts.flatMap((o) => (isGroup(o) ? o.options : o));

const CheckIcon = () => (
   <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
   >
      <path d="M20 6L9 17l-5-5" />
   </svg>
);

const Chevron = ({ open }: { open: boolean }) => (
   <svg
      className="nb-datepicker-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
         transform: open ? "rotate(180deg)" : undefined,
         transition: "transform 120ms",
      }}
   >
      <path d="M6 9l6 6 6-6" />
   </svg>
);

/** A custom select: single or multiple choice, groups, type-ahead and full keyboard support. */
export const Select = ({
   color = "neutral",
   label,
   hint,
   error,
   className,
   options,
   placeholder = "Select…",
   multiple = false,
   value,
   onChange,
   disabled,
   required,
   id,
   name,
   maxHeight = 260,
   ...rest
}: SelectProps) => {
   const autoId = React.useId();
   const triggerId = id ?? autoId;
   const isControlled = value !== undefined;
   const [internal, setInternal] = useState<string | string[]>(multiple ? [] : "");
   const currentValue = isControlled ? value! : internal;
   const currentArray = useMemo(
      () => (Array.isArray(currentValue) ? currentValue : currentValue ? [currentValue] : []),
      [currentValue]
   );

   const [open, setOpen] = useState(false);
   const [activeIndex, setActiveIndex] = useState(-1);
   const [search, setSearch] = useState("");
   const searchTimer = useRef<number | null>(null);

   const wrapRef = useRef<HTMLDivElement>(null);
   const triggerRef = useRef<HTMLButtonElement>(null);
   const listRef = useRef<HTMLDivElement>(null);
   const popupId = `nb-select-${React.useId().replace(/:/g, "")}`;

   const allOptions = useMemo(() => flatten(options), [options]);
   const selectedSet = useMemo(() => new Set(currentArray), [currentArray]);

   const selectedLabels = useMemo(
      () => allOptions.filter((o) => selectedSet.has(o.value)).map((o) => o.label),
      [allOptions, selectedSet]
   );

   const triggerText = selectedLabels.length ? selectedLabels.join(", ") : placeholder;

   const commit = (next: string | string[]) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
   };

   const close = () => {
      setOpen(false);
      setSearch("");
      triggerRef.current?.focus();
   };

   const toggleValue = (val: string) => {
      if (!multiple) {
         commit(val);
         close();
         return;
      }
      const set = new Set(selectedSet);
      if (set.has(val)) set.delete(val);
      else set.add(val);
      commit(Array.from(set));
   };

   const clearAll = () => commit(multiple ? [] : "");

   /* Seed active index when opening */
   useEffect(() => {
      if (!open) return;
      const firstSelected = allOptions.findIndex((o) => selectedSet.has(o.value));
      const idx = firstSelected >= 0 ? firstSelected : allOptions.findIndex((o) => !o.disabled);
      // Seeding the highlighted option when the list opens
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveIndex(idx);
      requestAnimationFrame(() => {
         listRef.current?.querySelector<HTMLElement>(`[data-index="${idx}"]`)?.focus();
      });
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [open]);

   /* Dismissal */
   useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
         if (!wrapRef.current?.contains(e.target as Node)) close();
      };
      const onKey = (e: KeyboardEvent) => {
         if (e.key === "Escape") close();
      };
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
         document.removeEventListener("mousedown", onDown);
         document.removeEventListener("keydown", onKey);
      };
   }, [open]);

   const moveTo = (dir: 1 | -1) => {
      if (!allOptions.length) return;
      let i = activeIndex;
      for (let n = 0; n < allOptions.length; n++) {
         i = (i + dir + allOptions.length) % allOptions.length;
         if (!allOptions[i].disabled) break;
      }
      setActiveIndex(i);
      requestAnimationFrame(() => {
         listRef.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.focus();
      });
   };

   const jumpTo = (i: number) => {
      setActiveIndex(i);
      requestAnimationFrame(() => {
         listRef.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.focus();
      });
   };

   const typeAhead = (char: string) => {
      if (searchTimer.current) window.clearTimeout(searchTimer.current);
      const next = (search + char).toLowerCase();
      setSearch(next);
      searchTimer.current = window.setTimeout(() => setSearch(""), 500);
      const i = allOptions.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(next));
      if (i >= 0) jumpTo(i);
   };

   const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (open) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
         e.preventDefault();
         setOpen(true);
      }
   };

   const onListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key.length === 1 && e.key !== " ") {
         typeAhead(e.key);
         return;
      }
      switch (e.key) {
         case "ArrowDown":
            e.preventDefault();
            moveTo(1);
            break;
         case "ArrowUp":
            e.preventDefault();
            moveTo(-1);
            break;
         case "Home": {
            e.preventDefault();
            const i = allOptions.findIndex((o) => !o.disabled);
            if (i >= 0) jumpTo(i);
            break;
         }
         case "End": {
            e.preventDefault();
            const i = [...allOptions].reverse().findIndex((o) => !o.disabled);
            if (i >= 0) jumpTo(allOptions.length - 1 - i);
            break;
         }
         case "Enter":
         case " ": {
            e.preventDefault();
            const opt = allOptions[activeIndex];
            if (opt && !opt.disabled) toggleValue(opt.value);
            break;
         }
         case "Tab":
            setOpen(false);
            break;
      }
   };

   const renderOption = (opt: SelectOption, flatIdx: number) => {
      const isSel = selectedSet.has(opt.value);
      const isActive = flatIdx === activeIndex;
      return (
         <div
            key={opt.value}
            id={`${popupId}-opt-${flatIdx}`}
            role="option"
            aria-selected={isSel}
            aria-disabled={opt.disabled || undefined}
            tabIndex={isActive ? 0 : -1}
            data-index={flatIdx}
            onMouseEnter={() => !opt.disabled && setActiveIndex(flatIdx)}
            onClick={() => !opt.disabled && toggleValue(opt.value)}
            className={[
               "nb-select-option",
               isActive && "nb-select-option-active",
               isSel && "nb-select-option-selected",
               opt.disabled && "nb-select-option-disabled",
            ]
               .filter(Boolean)
               .join(" ")}
         >
            {multiple && (
               <span className="nb-select-check" aria-hidden="true">
                  {isSel && <CheckIcon />}
               </span>
            )}
            <span className="nb-select-option-label">{opt.label}</span>
            {!multiple && isSel && <CheckIcon />}
         </div>
      );
   };

   let idx = 0;
   const rendered: React.ReactNode[] = [];
   for (const item of options) {
      if (isGroup(item)) {
         rendered.push(
            <div key={`g-${item.label}`} role="group" aria-label={item.label}>
               <div className="nb-select-group-label" role="presentation">
                  {item.label}
               </div>
               {item.options.map((opt) => renderOption(opt, idx++))}
            </div>
         );
      } else {
         rendered.push(renderOption(item, idx++));
      }
   }

   return (
      <div ref={wrapRef} className={cn("nb nb-field nb-select", colorClass(color))}>
         {label && (
            <label htmlFor={triggerId} className="nb-label">
               {label}
            </label>
         )}

         <button
            ref={triggerRef}
            type="button"
            id={triggerId}
            disabled={disabled}
            onClick={() => setOpen((o) => !o)}
            onKeyDown={onTriggerKeyDown}
            className={cn("nb-input nb-trigger", className)}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={popupId}
            aria-required={required || undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={fieldDescribedBy(triggerId, hint, error)}
            {...rest}
         >
            <span
               className={
                  selectedLabels.length
                     ? "nb-trigger-text"
                     : "nb-trigger-text nb-trigger-placeholder"
               }
            >
               {triggerText}
            </span>
            <Chevron open={open} />
         </button>

         {/* Form submission */}
         {name &&
            (multiple ? (
               currentArray.map((v) => <input key={v} type="hidden" name={name} value={v} />)
            ) : (
               <input type="hidden" name={name} value={(currentValue as string) ?? ""} />
            ))}

         {open && (
            <div
               id={popupId}
               role="listbox"
               aria-multiselectable={multiple || undefined}
               aria-label={typeof label === "string" ? label : placeholder}
               className="nb-datepicker-popup nb-select-popup"
            >
               <div
                  className="nb-select-options"
                  ref={listRef}
                  tabIndex={-1}
                  onKeyDown={onListKeyDown}
                  style={{ maxHeight }}
               >
                  {rendered.length ? rendered : <div className="nb-select-empty">No options</div>}
               </div>

               <div className="nb-select-footer">
                  <button type="button" onClick={close}>
                     Done
                  </button>
                  <button type="button" onClick={clearAll} disabled={selectedLabels.length === 0}>
                     Clear
                  </button>
               </div>
            </div>
         )}
         {error ? (
            <FieldError id={`${triggerId}-error`}>{error}</FieldError>
         ) : (
            hint && (
               <p id={`${triggerId}-hint`} className="nb-field-hint">
                  {hint}
               </p>
            )
         )}
      </div>
   );
};
