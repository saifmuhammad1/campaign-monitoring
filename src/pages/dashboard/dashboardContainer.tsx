import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ReactNode } from "react";

export interface Column<T> {
  header: string;
  accessor?: keyof T;
  cell?: (row: T, index: number) => ReactNode;
  className?: string;
}
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
}

export function CustomeTable<T>({ data, columns, rowKey }: DataTableProps<T>) {
  return (
    <div className="max-h-screen overflow-y-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col, i) => (
              <TableHead key={i} className={col.className}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row, index) => (
            <TableRow key={rowKey(row)}>
              {columns.map((col, i) => (
                <TableCell key={i} className={col.className}>
                  {col.cell
                    ? col.cell(row, index)
                    : col.accessor
                    ? String(row[col.accessor])
                    : null}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
