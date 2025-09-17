import { NewInfluencer } from "@/routeComponents/NewInFluencer";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected/new-influencer")({
  component: NewInfluencer,
});
