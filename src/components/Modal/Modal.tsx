import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type ModalProps = {
   open: boolean;
   /** Called on Esc, the close button, or a click outside. */
   onClose: () => void;
   title?: ReactNode;
   /** Buttons at the bottom. */
   footer?: ReactNode;
   children?: ReactNode;
   size?: "sm" | "md" | "lg";
   /** Color of the title bar. */
   color?: Color;
   /** Close when the backdrop is clicked. */
   closeOnBackdrop?: boolean;
   closeLabel?: string;
   className?: string;
};

const FOCUSABLE =
   'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** A dialog over the page. Traps focus, closes on Esc, and gives focus back when it closes. */
export const Modal = ({
   open,
   onClose,
   title,
   footer,
   children,
   size = "md",
   color = "yellow",
   closeOnBackdrop = true,
   closeLabel = "Close",
   className,
}: ModalProps) => {
   const titleId = useId();
   const dialogRef = useRef<HTMLDivElement>(null);
   const onCloseRef = useRef(onClose);
   useEffect(() => {
      onCloseRef.current = onClose;
   }, [onClose]);

   useEffect(() => {
      if (!open) return;
      const returnTo = document.activeElement as HTMLElement | null;
      const dialog = dialogRef.current;
      const first = dialog?.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? dialog)?.focus();
      const overflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const onKey = (event: globalThis.KeyboardEvent) => {
         if (event.key === "Escape") {
            event.stopPropagation();
            onCloseRef.current();
         }
         if (event.key === "Tab" && dialog) {
            const items = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)];
            if (!items.length) return;
            const firstItem = items[0];
            const lastItem = items[items.length - 1];
            if (event.shiftKey && document.activeElement === firstItem) {
               event.preventDefault();
               lastItem.focus();
            } else if (!event.shiftKey && document.activeElement === lastItem) {
               event.preventDefault();
               firstItem.focus();
            }
         }
      };
      document.addEventListener("keydown", onKey);
      return () => {
         document.removeEventListener("keydown", onKey);
         document.body.style.overflow = overflow;
         returnTo?.focus?.();
      };
   }, [open]);

   if (!open || typeof document === "undefined") return null;

   return createPortal(
      <div
         className="nb nb-modal-backdrop"
         onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) onClose();
         }}
      >
         <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            className={cn("nb-modal", `nb-modal-${size}`, colorClass(color), className)}
         >
            <div className="nb-modal-header">
               {title && (
                  <h2 id={titleId} className="nb-modal-title">
                     {title}
                  </h2>
               )}
               <button
                  type="button"
                  className="nb-modal-close"
                  aria-label={closeLabel}
                  onClick={onClose}
               >
                  ×
               </button>
            </div>
            <div className="nb-modal-body">{children}</div>
            {footer && <div className="nb-modal-footer">{footer}</div>}
         </div>
      </div>,
      document.body
   );
};
