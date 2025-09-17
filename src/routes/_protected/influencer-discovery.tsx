import { getAllInfluencer } from "@/api/services/influencer";
import { Loading } from "@/components/shared/Loading";
import type { InfluencerValidationSearchT } from "@/lib/types";
import { InfluencerDiscovery } from "@/routeComponents/InfluencerDiscovery";
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/_protected/influencer-discovery")({
  validateSearch: (search) => ({
    query: search.query ?? "",
    page: Number(search.page ?? 1),
    limit: Number(search.limit ?? 10),
  }),
  loader: async (ctx) => {
    const { query, page, limit } = ctx.location
      .search as InfluencerValidationSearchT;
    const influencers = await getAllInfluencer({
      query,
      page,
      limit,
    });
    return { influencers };
  },
  pendingMinMs: 500,
  pendingMs: 1,
  pendingComponent: () => <Loading />,
  component: InfluencerDiscovery,
});
