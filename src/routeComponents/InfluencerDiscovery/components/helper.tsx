
import type { ColumnDef } from "@tanstack/react-table";

// ui
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// helper
import type { Influencer } from "@/lib/helper";

// 

const formatFollowers = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return `${n}`;
};
const formatPct = (n: number, digits: number = 2) => `${n.toFixed(digits)}%`;

export const InfluencerColumns: ColumnDef<Influencer>[] = [
  {
    header: "Account",
    accessorKey: "name",
    cell: ({ row, table }) => {
      const data = row.original as Influencer;
      const selectedId = (table.options.meta as any)?.selectedId as
        | string
        | null;
      const onSelectedIdChange = (table.options.meta as any)
        ?.onSelectedIdChange as ((id: string | null) => void) | undefined;

      const isSelected = selectedId === row.id;

      return (
        <div className="flex items-center gap-3">
          {/* Radio look (purely visual) */}
          <span
            onClick={(e) => {
              e.stopPropagation();
              onSelectedIdChange?.(isSelected ? null : row.id);
            }}
            className={`inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border ${
              isSelected ? "border-primary" : "border-muted-foreground/30"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${isSelected ? "bg-primary" : "bg-transparent"}`}
            />
          </span>

          <Avatar className="h-8 w-8">
            <AvatarImage src={data.avatarUrl} alt={data.name} />
            <AvatarFallback>
              {data.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{data.name}</span>
        </div>
      );
    },
  },
  {
    header: "Followers",
    accessorKey: "followers",
    cell: ({ row }) => <span>{formatFollowers(row.original.followers)}</span>,
  },
  {
    header: "ER",
    accessorKey: "er",
    cell: ({ row }) => <span>{formatPct(row.original.er)}</span>,
  },
  {
    header: "Email",
    accessorKey: "email",
  },
  {
    header: "Platforms",
    accessorKey: "platforms",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.platforms.join(" | ")}
      </span>
    ),
  },
  {
    header: "Skills",
    accessorKey: "skills",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.skills.join(" | ")}
      </span>
    ),
  },
  {
    header: "Location",
    accessorKey: "location",
  },
  {
    header: "Growth",
    accessorKey: "growth",
    cell: ({ row }) => <span>{formatPct(row.original.growth, 0)}</span>,
  },
];
