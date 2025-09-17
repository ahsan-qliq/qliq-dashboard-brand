import { useState } from "react";
import { useLoaderData } from "@tanstack/react-router";

// components
import { Heading } from "@/components/shared/Heading";
import { DataTable } from "@/components/shared/data-table";

// route-components
import { Filters } from "@/routeComponents/InfluencerDiscovery/components/Filters";
import { Stats } from "@/routeComponents/InfluencerDiscovery/components/Stats";
import { InfluencerColumns } from "@/routeComponents/InfluencerDiscovery/components/influencer-columns";

export const InfluencerDiscovery = () => {
  const [selectedId, setSelectedId] = useState<string | null>();

  const { influencers } = useLoaderData({
    from: "/_protected/influencer-discovery",
  });


  return (
    <div className="container max-w-full bg-red-10 overflow-x-clip pb-10">
      <div className="mt-6 space-y-6">
        <Heading title={"Influencer Discovery"} />
        <Stats />
        <div className="rounded-2xl bg-white">
          <div className="p-4">
            <Filters />
          </div>
          <DataTable
            data={influencers?.data || []}
            columns={InfluencerColumns()}
            pageSize={10}
            getRowId={(r) => r.id}
            selectedId={selectedId}
            onSelectChange={(id) => setSelectedId(id as string)}
          />
        </div>
      </div>
    </div>
  );
};
