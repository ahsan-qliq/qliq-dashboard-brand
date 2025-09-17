// ui
import { Button } from "@/components/ui/button";

// components
import { Heading } from "@/components/shared/Heading";
import { Filter } from "./components/Filter";
import { DataTable } from "@/components/shared/data-table";
import { useState } from "react";

// helper
import { data } from "@/lib/helper";
import { InfluencerOutReachColumn } from "./components/helper";
import { CreateCampaign } from "./components/modal/CreateCampaign";

export const InfluencerOutbound = () => {
  const [selectedId, setSelectedId] = useState("");
  return (
    <div className="container max-w-full bg-red-10 overflow-x-clip">
      <div className="mt-6 space-y-6">
        <Heading title={"Influencer Outreach"} />
        <div className="flex gap-3">
          <Button className="bg-white rounded-full border border-primary text-black">
            Inbound
          </Button>
          <Button className="bg-white rounded-full border border-primary text-black">
            Outbound
          </Button>
          <CreateCampaign />
        </div>
        <Filter />
        <DataTable
          data={data}
          columns={InfluencerOutReachColumn(selectedId, setSelectedId)}
          pageSize={10}
          getRowId={(r) => r.id}
          selectedId={selectedId}
          onSelectChange={(id) => setSelectedId(id as string)}
        />
      </div>
    </div>
  );
};
