import type { ColumnDef } from "@tanstack/react-table";

// types
import type { BrandPaidT, InfluencerOutReachT } from "@/lib/types";

export const InfluencerOutReachColumn =
  (): ColumnDef<InfluencerOutReachT>[] => [];

export const BrandPaidColumn = (): ColumnDef<BrandPaidT>[] => [
  {
    header: "Gig Name",
    accessorKey: "gigId",
    cell: ({ row }) => <span>{row.original.gigId?.title || "-"}</span>,
  },
  {
    header: "Gig Descfription",
    accessorKey: "gigId",
    cell: ({ row }) => <span>{row.original.gigId?.description || "-"}</span>,
  },
  {
    header: "Influencer Name",
    accessorKey: "influencerId",
    cell: ({ row }) => <span>{row.original.influencerId?.name || "-"}</span>,
  },
  {
    header: "Influencer",
    accessorKey: "Influencer",
    cell: ({ row }) => <span>{row.original.influencerApprovalStatus}</span>,
  },
  {
    header: "Created At",
    accessorFn: (row) => row.updatedAt, // backend already sends this
    id: "updatedAt",
    cell: ({ row }) => {
      const date = row.original.updatedAt;
      return date ? new Date(date).toLocaleString() : "-";
    },
  },
  {
    header: "Gig Amount",
    accessorKey: "gigId",
    cell: ({ row }) => <span>{row.original.gigId?.amount || "-"}</span>,
  },
  {
    header: "Payment Status",
    accessorKey: "paymentStatus",
    cell: ({ row }) => <span>{row.original.paymentStatus}</span>,
  },
];
