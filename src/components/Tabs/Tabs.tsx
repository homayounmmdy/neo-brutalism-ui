import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type TabItem = {
   value: string;
   label: ReactNode;
   content: ReactNode;
   disabled?: boolean;
};

export type TabsProps = {
   items: TabItem[];
   /** The open tab (controlled). */
   value?: string;
   /** The tab open at first (uncontrolled); the first tab when left out. */
   defaultValue?: string;
   onChange?: (value: string) => void;
   /** Color of the open tab. */
   color?: Color;
   /** Accessible name of the tab list. */
   label?: string;
   className?: string;
};

/** Switches between panels of content. Arrow keys, Home and End move between tabs. */
export const Tabs = ({
   items,
   value,
   defaultValue,
   onChange,
   color = "yellow",
   label,
   className,
}: TabsProps) => {
   const baseId = useId();
   const [internal, setInternal] = useState(defaultValue ?? items.find((i) => !i.disabled)?.value);
   const current = value !== undefined ? value : internal;
   const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

   const select = (next: string) => {
      if (value === undefined) setInternal(next);
      onChange?.(next);
   };

   const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const enabled = items.map((item, i) => ({ item, i })).filter(({ item }) => !item.disabled);
      const at = enabled.findIndex(({ item }) => item.value === current);
      let next = -1;
      if (event.key === "ArrowRight") next = (at + 1) % enabled.length;
      else if (event.key === "ArrowLeft") next = (at - 1 + enabled.length) % enabled.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = enabled.length - 1;
      if (next < 0) return;
      event.preventDefault();
      const target = enabled[next];
      select(target.item.value);
      tabRefs.current[target.i]?.focus();
   };

   return (
      <div className={cn("nb nb-tabs", colorClass(color), className)}>
         <div role="tablist" aria-label={label} className="nb-tabs-list" onKeyDown={onKeyDown}>
            {items.map((item, i) => {
               const selected = item.value === current;
               return (
                  <button
                     key={item.value}
                     ref={(el) => {
                        tabRefs.current[i] = el;
                     }}
                     type="button"
                     role="tab"
                     id={`${baseId}-tab-${item.value}`}
                     aria-selected={selected}
                     aria-controls={`${baseId}-panel-${item.value}`}
                     tabIndex={selected ? 0 : -1}
                     disabled={item.disabled}
                     className={cn("nb-tab", selected && "nb-tab-selected")}
                     onClick={() => select(item.value)}
                  >
                     {item.label}
                  </button>
               );
            })}
         </div>
         {items.map((item) =>
            item.value === current ? (
               <div
                  key={item.value}
                  role="tabpanel"
                  id={`${baseId}-panel-${item.value}`}
                  aria-labelledby={`${baseId}-tab-${item.value}`}
                  tabIndex={0}
                  className="nb-tab-panel"
               >
                  {item.content}
               </div>
            ) : null
         )}
      </div>
   );
};
