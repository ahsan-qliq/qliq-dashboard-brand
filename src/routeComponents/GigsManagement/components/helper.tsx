import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";

// ui
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { successfullFees } from "@/api/services/gigs";

export type GigT = {
  _id: string;
  id: string;
  date: string;
  gigType: string;
  type: string;
  description: string;
  deadline: string;
  price: number;
  status: "pending" | "active" | "completed" | "cancelled";
  influencerApprovalStatus: string;
  brandId: string;
  gigId: {
    _id: string;
    title: string;
    description: string;
    amount: number;
  };
  influencerId: {
    name: string;
    _id: string;
  };
  taskProgress: string;
  paymentStatus: string;
};

const onHandlePayement = async (selected: GigT) => {
  const data = {
    gigAssignmentId: selected._id,
    gigId: selected.gigId._id,
    brandId: selected.brandId,
    influencerId: selected.influencerId._id,
    amount: selected.gigId.amount,
  };
  try {
    const response = await successfullFees(data);
    console.log(response);
    if (response?.success) {
      window.open(response?.checkoutUrl, "_blank");
    }
  } catch (error) {
    console.log(error);
  }
};
export const GigColumns = (): ColumnDef<GigT>[] => [
  {
    header: "GIG & INFLUENCER",
    accessorKey: "title",
    cell: ({ row }) => {
      const gig = row.original.gigId;
      const influencer = row.original.influencerId;
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{gig?.title}</span>
          <span className="text-sm text-gray-500">{influencer?.name}</span>
        </div>
      );
    },
  },
  {
    header: "STATUS",
    accessorKey: "influencerApprovalStatus",
    cell: ({ row }) => {
      const status = row.original.influencerApprovalStatus;

      const statusStyles: Record<string, string> = {
        Accepted: "bg-green-100 text-green-700",
        Pending: "bg-amber-100 text-amber-700",
        Declined: "bg-red-100 text-red-700",
      };

      return (
        <Badge
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    header: "TASK PROGRESS",
    accessorKey: "taskProgress",
    cell: ({ row }) => {
      const progress = row.original.taskProgress!; // e.g., { status: "In Progress", completed: 1, total: 3 }
      if (!progress) return <span className="text-gray-400">Not Started</span>;

      const progressStyles: Record<string, string> = {
        "Not Started": "text-gray-400",
        "In Progress": "text-blue-600 font-medium",
        Completed: "text-green-600 font-medium",
      };

      return (
        <div className="flex items-center gap-2">
          <span className={progressStyles["Not Started"] || "text-gray-600"}>
            {status}
          </span>
        </div>
      );
    },
  },
  {
    header: "PAYMENT",
    accessorKey: "payment",
    cell: ({ row }) => {
      const { influencerApprovalStatus, paymentStatus } = row.original;
      const { amount } = row.original.gigId;

      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Success Amount</span>
            <span className="text-gray-400">
              {influencerApprovalStatus === "Pending" ? (
                "Locked"
              ) : (
                <>
                  {paymentStatus === "Paid" ? (
                    <span className="text-green-600">✔ Paid</span>
                  ) : (
                    <Button
                      onClick={() => onHandlePayement(row.original as GigT)}
                      className="bg-blue-600 text-white px-4 py-1 text-sm"
                    >
                      Pay ${amount}
                    </Button>
                  )}
                </>
              )}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Task Completion</span>
            <span className="text-gray-400">
              {influencerApprovalStatus === "completed" ? (
                <Button className="bg-blue-600 text-white px-4 py-1 text-sm">
                  Pay ${amount}
                </Button>
              ) : (
                <span className="text-gray-400">Locked</span>
              )}
            </span>
          </div>
        </div>
      );
    },
  },
  // {
  //   header: "REPORTS",
  //   id: "reports",
  //   cell: ({ row }) => (
  //     <Button
  //       className="bg-primary border border-primary rounded-full text-white text-sm px-4 py-1"
  //       variant="outline"
  //       size="sm"
  //       onClick={() => alert(`Report for gig ID: ${row.original.id}`)}
  //     >
  //       Reports
  //     </Button>
  //   ),
  // },
];
export const AcceptedGigColumns = (): ColumnDef<GigT>[] => [
  {
    header: "GIG & INFLUENCER",
    accessorKey: "title",
    cell: ({ row }) => {
      const gig = row.original.gigId;
      const influencer = row.original.influencerId;
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{gig?.title}</span>
          <span className="text-sm text-gray-500">{influencer?.name}</span>
        </div>
      );
    },
  },
  {
    header: "STATUS",
    accessorKey: "influencerApprovalStatus",
    cell: ({ row }) => {
      const status = row.original.influencerApprovalStatus;

      const statusStyles: Record<string, string> = {
        Accepted: "bg-green-100 text-green-700",
        Pending: "bg-amber-100 text-amber-700",
        Declined: "bg-red-100 text-red-700",
      };

      return (
        <Badge
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    header: "TASK PROGRESS",
    accessorKey: "taskProgress",
    cell: ({ row }) => {
      const progress = row.original.taskProgress!; // e.g., { status: "In Progress", completed: 1, total: 3 }
      if (!progress) return <span className="text-gray-400">Not Started</span>;

      const progressStyles: Record<string, string> = {
        "Not Started": "text-gray-400",
        "In Progress": "text-blue-600 font-medium",
        Completed: "text-green-600 font-medium",
      };

      return (
        <div className="flex items-center gap-2">
          <span className={progressStyles["Not Started"] || "text-gray-600"}>
            {status}
          </span>
        </div>
      );
    },
  },
  {
    header: "PAYMENT",
    accessorKey: "payment",
    cell: ({ row }) => {
      const { influencerApprovalStatus, paymentStatus } = row.original;
      const { amount } = row.original.gigId;

      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Success Amount</span>
            <span className="text-gray-400">
              {influencerApprovalStatus === "Pending" ? (
                "Locked"
              ) : (
                <>
                  {paymentStatus === "Paid" ? (
                    <span className="text-green-600">✔ Paid</span>
                  ) : (
                    <Button
                      onClick={() => onHandlePayement(row.original as GigT)}
                      className="bg-blue-600 text-white px-4 py-1 text-sm"
                    >
                      Pay ${amount}
                    </Button>
                  )}
                </>
              )}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Task Completion</span>
            <span className="text-gray-400">
              {influencerApprovalStatus === "completed" ? (
                <Button className="bg-blue-600 text-white px-4 py-1 text-sm">
                  Pay ${amount}
                </Button>
              ) : (
                <span className="text-gray-400">Locked</span>
              )}
            </span>
          </div>
        </div>
      );
    },
  },
  // {
  //   header: "REPORTS",
  //   id: "reports",
  //   cell: ({ row }) => (
  //     <Button
  //       className="bg-primary border border-primary rounded-full text-white text-sm px-4 py-1"
  //       variant="outline"
  //       size="sm"
  //       onClick={() => alert(`Report for gig ID: ${row.original.id}`)}
  //     >
  //       Reports
  //     </Button>
  //   ),
  // },
];
// export const GigColumns = ()
// : ColumnDef<GigT>[] => [
//   {
//     header: "GIG NAME",
//     accessorKey: "title",
//     cell: ({ row }) => {
//       const gig = row.original.gigId;
//       return <span>{gig?.title}</span>;
//     },
//   },
//   {
//     header: "INFLUENCER NAME",
//     accessorKey: "influencerId",
//     cell: ({ row }) => {
//       const influencer = row.original.influencerId;
//       return <span className="text-gray-500">{influencer?.name}</span>;
//     },
//   },
//   {
//     header: "STATUS",
//     accessorKey: "influencerApprovalStatus",
//     cell: ({ row }) => {
//       const status = row.original.influencerApprovalStatus;
//       return (
//         <span
//           className={`p-2 rounded-full text-xs font-medium ${status === "Accepted" && "bg-green-100 text-green-700"}
//     ${status === "Pending" && "bg-amber-100 text-amber-700"}
//     ${status === "Declined" && "bg-red-100 text-red-700"}`}
//         >
//           {status}
//         </span>
//       );
//     },
//   },
//   {
//     header: "PAYMENT",
//     accessorKey: "title",
//     cell: ({ row }) => {
//       const status = row.original.influencerApprovalStatus;
//       return (
//         <div>
//           {status === "Pending" ? (
//             <span className="text-gray-500">Locked</span>
//           ) : status === "Pending" ? (
//             "Paid"
//           ) : (
//             <Button>PayNow</Button>
//           )}{" "}
//         </div>
//       );
//     },
//   },
//   {
//     header: "Reports",
//     id: "reports",
//     cell: ({ row }) => (
//       <Button
//         className="bg-primary border border-primary rounded-full text-white"
//         variant="outline"
//         size="sm"
//         onClick={() => alert(`Report for gig ID: ${row.original.id}`)}
//       >
//         Reports
//       </Button>
//     ),
//   },
// ];

export const FormSchema = z
  .object({
    title: z.string().min(1, "Campaign title is required"),
    description: z.string().min(1, "Description is required"),
    typeOfGig: z.enum(
      [
        "Purchase",
        "Like & Watch",
        "Like & Comment",
        "Comment & Watch",
        "Share & Watch",
        "Other",
      ],
      "Type of gig is required"
    ),
    platform: z.string("Platform is required"),
    startDate: z.date(),
    endDate: z.date(),
    amount: z.number().min(1, "Price must be at least 1").optional(),
    target: z.number().min(1, "Target Reach must be at least 1"),
    file: z.instanceof(File).optional(),
    customerDiscountPercentage: z.number().optional(),
    influencerCommissionPercentage: z.number().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.typeOfGig === "Purchase") {
      if (data.customerDiscountPercentage === undefined) {
        ctx.addIssue({
          path: ["customerDiscountPercentage"],
          message: "Customer discount is required for Purchase gigs",
          code: z.ZodIssueCode.custom,
        });
      }
      if (data.influencerCommissionPercentage === undefined) {
        ctx.addIssue({
          path: ["influencerCommissionPercentage"],
          message: "Influencer commission is required for Purchase gigs",
          code: z.ZodIssueCode.custom,
        });
      }
    }
  });
