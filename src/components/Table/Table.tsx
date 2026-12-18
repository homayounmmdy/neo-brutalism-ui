import type { Key, ReactNode } from "react";
import { cn, colorClass } from "../../lib/cn";
import type { Color } from "../../lib/types";

export type TableColumn<T> = {
   /** Field to show; a dotted path like "company.name" works too. */
   key: string;
   header: ReactNode;
   /** Custom cell. */
   render?: (row: T) => ReactNode;
   align?: "left" | "center" | "right";
};

export type TableProps<T> = {
   columns: TableColumn<T>[];
   data?: T[];
   getRowKey: (row: T) => Key;
   /** Shows the loading message instead of rows. */
   isLoading?: boolean;
   /** Shows the error instead of rows: a string, an Error, or anything truthy. */
   error?: unknown;
   /** Header color. */
   color?: Color;
   /** Zebra rows. */
   striped?: boolean;
   caption?: ReactNode;
   emptyMessage?: ReactNode;
   loadingMessage?: ReactNode;
   className?: string;
};

const getValue = (row: unknown, path: string): unknown =>
   path.split(".").reduce<unknown>((acc, key) => {
      if (acc == null || typeof acc !== "object") return undefined;
      return (acc as Record<string, unknown>)[key];
   }, row);

const errorText = (error: unknown): string | null => {
   if (!error) return null;
   if (typeof error === "string") return error;
   if (error instanceof Error) return error.message;
   return "Something went wrong.";
};

/** A data table with loading, error and empty states. */
export function Table<T>({
   columns,
   data = [],
   getRowKey,
   isLoading = false,
   error,
   color = "cyan",
   striped = true,
   caption,
   emptyMessage = "No data found.",
   loadingMessage = "Loading…",
   className,
}: TableProps<T>) {
   const message = errorText(error);
   return (
      <div
         className={cn("nb nb-table", colorClass(color), striped && "nb-table-striped", className)}
      >
         {message ? (
            <p role="alert" className="nb-table-message nb-table-error">
               {message}
            </p>
         ) : isLoading ? (
            <p role="status" className="nb-table-message">
               {loadingMessage}
            </p>
         ) : (
            <div className="nb-table-scroll">
               <table>
                  {caption && <caption className="nb-sr-only">{caption}</caption>}
                  <thead>
                     <tr>
                        {columns.map((col) => (
                           <th key={col.key} scope="col" style={{ textAlign: col.align }}>
                              {col.header}
                           </th>
                        ))}
                     </tr>
                  </thead>
                  <tbody>
                     {data.length === 0 ? (
                        <tr>
                           <td colSpan={columns.length} className="nb-table-empty">
                              {emptyMessage}
                           </td>
                        </tr>
                     ) : (
                        data.map((row) => (
                           <tr key={getRowKey(row)}>
                              {columns.map((col) => (
                                 <td key={col.key} style={{ textAlign: col.align }}>
                                    {col.render
                                       ? col.render(row)
                                       : String(getValue(row, col.key) ?? "")}
                                 </td>
                              ))}
                           </tr>
                        ))
                     )}
                  </tbody>
               </table>
            </div>
         )}
      </div>
   );
}
