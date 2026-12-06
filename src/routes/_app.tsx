import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/_app")({
  component: function AppLayout() {
    return (
      <SiteFrame>
        <Outlet />
      </SiteFrame>
    );
  },
});
