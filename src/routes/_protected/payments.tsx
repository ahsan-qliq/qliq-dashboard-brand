import { getAllPaidGigs } from "@/api/services/payement.api";
import { Payments } from "@/routeComponents/payments";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected/payments")({
  loader: async () => {
    const paidGigs = await getAllPaidGigs();
    return {
      paidGigs,
    };
  },
  component: Payments,
});
