import { createFileRoute } from "@tanstack/react-router";
import { ClaimProfileComponent } from "@/routeComponents/claim-profile";

export const Route = createFileRoute("/_auth/claim-profile")({
  component: ClaimProfileComponent,
});
