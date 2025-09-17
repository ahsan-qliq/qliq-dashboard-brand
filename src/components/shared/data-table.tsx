import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type RowId = string | number;

type DataTableProps<TData> = {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pageSize?: number;
  /** return a stable id for each row (defaults to 'id' if present) */
  getRowId?: (originalRow: TData, idx: number) => RowId;
  /** single-select radio behavior */
  selectedId?: RowId | null;
  onSelectChange?: (nextId: RowId | null, row?: any) => void;
  className?: string;
};

export function DataTable<TData>({
  columns,
  data,
  pageSize = 10,
  getRowId,
  // selectedId,
  // onSelectChange,
  className,
}: DataTableProps<TData>) {
  const [{ pageIndex, pageSize: ps }, setPagination] = React.useState({
    pageIndex: 0,
    pageSize,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: getRowId ?? ((row: any, i) => (row?.id ?? i) as string | number), // fallback
    state: { pagination: { pageIndex, pageSize: ps } },
    onPaginationChange: (updater) => {
      const next =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize: ps })
          : updater;
      setPagination(next);
    },
  });

  return (
    <div className={cn("w-full border rounded-b-2xl bg-white", className)}>
      <div className="overflow-x-auto">
        <Table>
          {/* Header */}
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="border-none">
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      " px-4 whitespace-nowrap text-muted-foreground  bg-muted/30 text-gray-400  font-semibold",
                      "first:rounded-l-2xl last:rounded-r-2xl",
                      "h-10 border-b"
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          {/* Body */}
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-muted/20 border-b last:border-0"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-4 px-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer / Pagination */}
      {/* <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3">
          <div className="text-sm text-muted-foreground">
            Page <strong>{pageIndex + 1}</strong> of{" "}
            <strong>{table.getPageCount()}</strong>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm">Rows per page</label>
            <Input
              type="number"
              min={1}
              value={ps}
              onChange={(e) =>
                table.setPageSize(Math.max(1, Number(e.target.value) || 1))
              }
              className="w-20"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              « First
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              Last »
            </Button>
          </div>
        </div> */}
    </div>
  );
}

/** A tiny helper radio cell you can reuse */
export function RadioCell({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <input
      type="radio"
      name="row-select"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 accent-black cursor-pointer"
    />
  );
}
