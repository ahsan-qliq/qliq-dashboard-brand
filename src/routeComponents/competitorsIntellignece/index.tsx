// components
import { Heading } from "@/components/shared/Heading";

// route-components
import { Filter } from "./components/Filter";
import { productOfferData } from "@/lib/helper";
import { DataTable } from "@/components/shared/data-table";
import { productOfferColumns } from "./components/helper";
import { useState } from "react";

export const CompetitorsIntelligence = () => {
  const [selectedId, setSelectedId] = useState("");
  return (
    <div className="container max-w-full overflow-x-clip">
      <div className="mt-6 space-y-6">
        <Heading title={"Product & Price Benchmarking Details"} />
        <Filter />
        <DataTable
          data={productOfferData}
          columns={productOfferColumns(selectedId, setSelectedId)}
          pageSize={10}
          getRowId={(r) => r.id}
          selectedId={selectedId}
          onSelectChange={(id) => setSelectedId(id as string)}
        />
      </div>
    </div>
  );
};
