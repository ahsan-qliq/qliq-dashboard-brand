import { getFollowersStats, getInfluencerStats } from "@/api/services/subscribers";
import { MySubscriber } from "@/routeComponents/MySubscriber";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected/my-subscribers")({
  loader: async () => {
    const followersStats = await getFollowersStats();
    const influencerStats = await getInfluencerStats()
    return { followersStats, influencerStats };
  },
  component: MySubscriber,
});
