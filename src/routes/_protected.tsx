import { createFileRoute, Outlet } from "@tanstack/react-router";

// components
import { Header } from "@/components/shared/Header";

export const Route = createFileRoute("/_protected")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen w-screen pb-10 bg-gradient-to-br from-white via-[#0082FF]/20 to-[#0082FF]/10">
      <Header />
      <Outlet />
    </div>
  );
}
