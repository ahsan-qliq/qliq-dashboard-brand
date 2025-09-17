import type { ColumnDef } from "@tanstack/react-table"; // or <img src=...> if not in Next.js
// import { RadioCell } from "@/components/shared/data-table";

export type Influencer = {
  id: string;
  name: string;
  avatar: string;
  followers: number;
  er: number;
  email: string;
  platforms: string[];
  skills: string[];
  location: string;
  growth: number;
};

// const compactNumber = (n: number) =>
//   n >= 1_000_000
//     ? `${Math.round(n / 1_000_0) / 100}M`
//     : n >= 1_000
//       ? `${Math.round(n / 100) / 10}K`
//       : `${n}`;

// const pct = (v: number, digits = 2) => `${(v * 100).toFixed(digits)}%`;

// const listPipe = (arr: string[]) => arr.join(" | ");

export const InfluencerColumns = () // selectedId: string | null,
// onSelect: (id: string) => void
: ColumnDef<Influencer, unknown>[] => [
  // {
  //   id: "select",
  //   header: () => null,
  //   cell: ({ row }) => {
  //     const r = row.original;
  //     return (
  //       <RadioCell
  //         checked={selectedId === r.id}
  //         onChange={() => onSelect(r.id)}
  //       />
  //     );
  //   },
  //   size: 40,
  // },
  {
    accessorKey: "name",
    header: "Account",
    // cell: ({ row }) => {
    //   const r = row.original;
    //   return (
    //     <div className="flex items-center gap-3">
    //       {/* avatar */}
    //       <div className="h-8 w-8 rounded-full overflow-hidden bg-muted">
    //         {/* replace Image with <img> if not using Next */}
    //         <img src={r.avatar} alt={r.name} width={32} height={32} />
    //       </div>
    //       <span className="font-medium">{r.name}</span>
    //     </div>
    //   );
    // },
    cell: ({ row }) => {
      const r = row.original;

      // pick a random color from a palette (or hash by name for consistency)
      const colors = [
        "bg-red-500",
        "bg-green-500",
        "bg-blue-500",
        "bg-purple-500",
        "bg-yellow-500",
        "bg-pink-500",
        "bg-indigo-500",
      ];
      const randomColor = colors[r?.name?.charCodeAt?.(0) % colors.length];

      return (
        <div className="flex items-center gap-3">
          {/* Circle avatar substitute */}
          <div
            className={`h-8 w-8 rounded-full flex items-center justify-center text-white font-bold ${randomColor}`}
          >
            {r.name?.charAt?.(0).toUpperCase()}
          </div>
          <span className="font-medium">{r.name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "followers",
    header: "Followers",
    cell: () => <span className="font-medium"> 7 K</span>,
  },
  {
    accessorKey: "er",
    header: "ER",
    cell: () => <span>0.11%</span>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ getValue }) => {
      const v = getValue() as string;
      return (
        <a href={`mailto:${v}`} className="underline-offset-2 hover:underline">
          {v}
        </a>
      );
    },
  },
  // {
  //   accessorKey: "platforms",
  //   header: "Platforms",
  //   cell: ({ getValue }) => (
  //     <span className="whitespace-nowrap">{listPipe(getValue() as string[])}</span>
  //   ),
  // },
  // {
  //   accessorKey: "skills",
  //   header: "Skills",
  //   cell: ({ getValue }) => (
  //     <span className="whitespace-nowrap">{listPipe(getValue() as string[])}</span>
  //   ),
  // },
  // {
  //   accessorKey: "location",
  //   header: "Location",
  //   cell: ({ getValue }) => <span>{getValue() as string}</span>,
  // },
  // {
  //   accessorKey: "growth",
  //   header: "Growth",
  //   cell: ({ getValue }) => {
  //     const v = getValue() as number; // e.g., 1.02
  //     const label = `${Math.round(v * 100)}%`;
  //     return <span className="text-emerald-600 font-medium">{label}</span>;
  //   },
  // },
];
