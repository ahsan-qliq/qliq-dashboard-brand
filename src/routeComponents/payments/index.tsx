import { CustomSelect } from "@/components/shared/CustomStyle";
import { DataTable } from "@/components/shared/data-table";
import { Heading } from "@/components/shared/Heading";
import { useState } from "react";
// import { data } from "@/lib/helper";
import { BrandPaidColumn } from "./components/helper";
import { useLoaderData } from "@tanstack/react-router";

export const Payments = () => {
  const { paidGigs } = useLoaderData({
    from: "/_protected/payments",
  });
  const [selectedId, setSelectedId] = useState("");
  return (
    <div className="container max-w-full overflow-x-clip">
      <Heading title={"Payments"} />
      <div className="mt-6">
        <div className="flex justify-end bg-white py-4 px-4 rounded-t-2xl">
          {/* <div className="flex flex-col w-full gap-3 lg:flex-row lg:w-fit">
            <Button className="bg-white rounded-full border border-primary text-black">
              Active Gigs
            </Button>
            <Button className="bg-white rounded-full border border-primary text-black">
              Previous Gigs
            </Button>
            <Button className="bg-white rounded-full border border-primary text-black">
              Make a Payment
            </Button>
          </div> */}
          <div className="w-full lg:w-fit">
            <CustomSelect
              placeholder="Filter by Days"
              onChange={(fv) => console.log(fv)}
              options={[
                { label: "Today", value: "today" },
                { label: "Last 7 Days", value: "7d" },
                { label: "Last 14 Days", value: "14d" },
                { label: "Last 30 Days", value: "30d" },
                { label: "Last 90 Days", value: "90d" },
                { label: "This Year", value: "year" },
              ]}
            />
          </div>
        </div>
        <DataTable
          data={paidGigs || []}
          columns={BrandPaidColumn()}
          pageSize={10}
          getRowId={(r) => r.id}
          selectedId={selectedId}
          onSelectChange={(id) => setSelectedId(id as string)}
        />
      </div>
    </div>
  );
};
