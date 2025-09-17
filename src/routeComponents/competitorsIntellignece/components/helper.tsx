import type { ColumnDef } from "@tanstack/react-table";

// types
import type { ProductOffer } from "@/lib/types";
import { RadioCell } from "@/components/shared/data-table";

export const productOfferColumns = (
  selectedId: string | null,
  onSelect: (id: string) => void
): ColumnDef<ProductOffer>[] => [
  {
    id: "select",
    header: () => null,
    cell: ({ row }) => {
      const r = row.original;
      return (
        <RadioCell
          checked={selectedId === r.id}
          onChange={() => onSelect(r.id)}
        />
      );
    },
    size: 40,
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "productName",
    header: "Product Name",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const value = row.getValue("price") as number;
      return <span>${value.toFixed(2)}</span>;
    },
  },
  {
    accessorKey: "brand",
    header: "Brand",
  },
  {
    accessorKey: "offer",
    header: "Brand Offer",
  },
  {
    accessorKey: "offerStart",
    header: "Offer Start",
  },
  {
    accessorKey: "offerEnd",
    header: "Offer End",
  },
  {
    accessorKey: "overlap",
    header: "Overlap",
    cell: ({ row }) => {
      const overlap = row.getValue("overlap") as boolean;
      return overlap ? (
        <span className="text-red-500 font-medium">Yes</span>
      ) : (
        <span className="text-green-600">No</span>
      );
    },
  },
];
