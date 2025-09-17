import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// route-components
import { GigsManagement } from "@/routeComponents/GigsManagement";

// components
import { Loading } from "@/components/shared/Loading";

// types
import type { InfluencerValidationSearchT } from "@/lib/types";

// api
import { getAllGigs } from "@/api/services/gigs";
import { getAllInfluencer } from "@/api/services/influencer";

export const Route = createFileRoute("/_protected/gigs-management")({
  validateSearch: z.object({
    tab: z.enum(["all", "pay"]).default("all"),
    query: z.string().optional().default(""),
    page: z.number().optional().default(1),
    limit: z.number().optional().default(10),
    platform: z.string().optional(),
    category: z.string().optional()
  }),
  loader: async (ctx) => {
    const { query, page, limit } = ctx.location
      .search as InfluencerValidationSearchT;
    const influencers = await getAllInfluencer({
      query,
      page,
      limit,
    });
    const gigs = await getAllGigs();
    return { influencers, gigs };
  },
  pendingMinMs: 500,
  pendingMs: 1,
  pendingComponent: () => <Loading />,
  component: GigsManagement,
});
