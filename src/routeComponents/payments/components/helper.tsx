import { Badge } from "@/components/ui/badge"; // shadcn badge (if you use shadcn)
import type { BrandPaidT } from "@/lib/types";
import type { ColumnDef } from "@tanstack/react-table";

export const BrandPaidColumn = (): ColumnDef<BrandPaidT>[] => [
  {
    header: "Gig Name",
    accessorKey: "gigId",
    cell: ({ row }) => (
      <span className="capitalize font-medium text-gray-800">
        {row.original.gigId?.title || "-"}
      </span>
    ),
  },
  {
    header: "Gig Description",
    accessorKey: "gigId",
    cell: ({ row }) => (
      <span className="capitalize text-sm line-clamp-2">
        {row.original.gigId?.description || "-"}
      </span>
    ),
  },
  {
    header: "Influencer Name",
    accessorKey: "influencerId",
    cell: ({ row }) => (
      <span className="capitalize font-semibold text-primary">
        {row.original.influencerId?.name || "-"}
      </span>
    ),
  },
  {
    header: "Approval Status",
    accessorKey: "influencerApprovalStatus",
    cell: ({ row }) => {
      const status = row.original.influencerApprovalStatus;

      return (
        <Badge className={`bg-green-100 text-green-700 px-2 py-1 rounded-full`}>
          {status || "-"}
        </Badge>
      );
    },
  },
  {
    header: "Created At",
    accessorFn: (row) => row.updatedAt,
    id: "updatedAt",
    cell: ({ row }) => {
      const date = row.original.updatedAt;
      return (
        <span className="">
          {date ? new Date(date).toLocaleDateString() : "-"}
        </span>
      );
    },
  },
  {
    header: "Gig Amount",
    accessorKey: "gigId",
    cell: ({ row }) => {
      const amount = row.original.gigId?.amount;
      return (
        <span className="font-semibold text-green-700">
          {amount ? `$${amount}` : "-"}
        </span>
      );
    },
  },
  {
    header: "Payment Status",
    accessorKey: "paymentStatus",
    cell: ({ row }) => {
      const status = row.original.paymentStatus;
      const color =
        status === "Paid"
          ? "bg-green-100 text-green-700"
          : "bg-orange-100 text-orange-700";

      return (
        <Badge className={`${color} px-2 py-1 rounded-full`}>
          {status || "-"}
        </Badge>
      );
    },
  },
];
