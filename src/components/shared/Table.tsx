    import * as React from "react";
    import {
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
    } from "@tanstack/react-table";
    import type { ColumnDef } from "@tanstack/react-table";

    // ===== shadcn/ui components =====
    import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    } from "@/components/ui/table";
    import { Button } from "@/components/ui/button";
    import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    } from "@/components/ui/select";

    type DataTableProps<TData, TValue> = {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    initialPageSize?: number;
    pageSizeOptions?: number[];
    selectedId?: string | null;
    onSelectedIdChange?: (id: string | null) => void;
    getRowId?: (row: TData) => string;
    };

    export function DataTable<TData, TValue>({
    columns,
    data,
    initialPageSize = 10,
    pageSizeOptions = [5, 10, 20, 50],
    selectedId,
    onSelectedIdChange,
    getRowId,
    }: DataTableProps<TData, TValue>) {
    const [pageSize, setPageSize] = React.useState(initialPageSize);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        state: {
        pagination: { pageIndex: 0, pageSize },
        },
        onPaginationChange: (updater) => {
        // TanStack passes a function or object, both supported here.
        const next =
            typeof updater === "function"
            ? updater({ pageIndex: 0, pageSize })
            : updater;
        // We control only pageSize externally; pageIndex is managed internally by table methods.
        },
        // Provide a stable row id so selection works even if the array order changes.
        getRowId: (original, index, parent) => {
        const id = getRowId
            ? getRowId(original)
            : ((original as any)?.id ?? String(index));
        return id;
        },
        meta: {
        selectedId,
        onSelectedIdChange,
        } as any,
    });

    // Ensure table knows our current page size
    React.useEffect(() => {
        table.setPageSize(pageSize);
    }, [pageSize]);

    const pageIndex = table.getState().pagination.pageIndex;
    const pageCount = table.getPageCount();

    return (
        <div className="w-full">
        <div className="w-full overflow-x-auto">
            <Table className="space-y-8">
            <TableHeader >
                {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                    key={headerGroup.id}
                >
                    {headerGroup.headers.map((header) => (
                    <TableHead
                        key={header.id}
                        className="whitespace-nowrap text-muted-foreground"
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

            <TableBody className="pt-5">
                {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                    <TableRow
                    key={row.id}
                    data-state={
                        row.id === (selectedId ?? "") ? "selected" : undefined
                    }
                    className={
                        row.id === (selectedId ?? "")
                        ? "bg-muted/50 hover:bg-muted/50"
                        : undefined
                    }
                    onClick={() =>
                        onSelectedIdChange?.(row.id === selectedId ? null : row.id)
                    }
                    >
                    {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="whitespace-nowrap">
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

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page</span>
            <Select
                value={String(pageSize)}
                onValueChange={(v) => setPageSize(Number(v))}
            >
                <SelectTrigger className="h-8 w-[110px]">
                <SelectValue />
                </SelectTrigger>
                <SelectContent align="start">
                {pageSizeOptions.map((opt) => (
                    <SelectItem key={opt} value={String(opt)}>
                    {opt}
                    </SelectItem>
                ))}
                </SelectContent>
            </Select>
            </div>

            {/* Page x of y */}
            <div className="text-sm text-muted-foreground">
            Page <span className="font-medium">{pageIndex + 1}</span> of{" "}
            {pageCount || 1}
            </div>

            {/* Pager */}
            <div className="flex items-center gap-2">
            <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
            >
                Previous
            </Button>
            <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
            >
                Next
            </Button>
            </div>
        </div>
        </div>
    );
    }
