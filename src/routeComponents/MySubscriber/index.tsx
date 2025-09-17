import { Heading } from "@/components/shared/Heading";
// import { subscribersStats } from "@/lib/helper";
import StatsCard from "./components/StatsCard";
import { DataTable } from "@/components/shared/data-table";
import { InfluencerColumns } from "@/routeComponents/InfluencerDiscovery/components/influencer-columns";
import React from "react";
import { rows } from "@/lib/helper";
import { Button } from "@/components/ui/button";
import { SearchT } from "@/components/shared/Search";
import { SendQoyn } from "./components/modal/SendQoyn";
import { SendRequest } from "./components/modal/SendRequest";
import { useLoaderData } from "@tanstack/react-router";
import { Eye, UserPlus, Wallet } from "lucide-react";

export const MySubscriber = () => {
  const [selectedId, setSelectedId] = React.useState<string | null>(rows[0].id);
  const { followersStats, influencerStats } = useLoaderData({
    from: "/_protected/my-subscribers",
  });
  console.log(influencerStats, "influencerStats");
  return (
    <div className="container max-w-full bg-red-10 overflow-x-clip">
      <div className="mt-6 space-y-6">
        <Heading title={"My Subscriber"} />

        <div className="grid grid-cols-1 h-full gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* {subscribersStats?.map(
            ({
              title,
              currentCount,
              potentialcount,
              labelcurrent,
              labelPotential,
              icon,
              btnLabel,
            }) => ( */}
          <StatsCard
            title={"Influencer"}
            currentCount={influencerStats?.count}
            potentialcount={influencerStats?.lastThirtyDays}
            labelcurrent={"Current Influencer Partners"}
            labelPotential={"Potential Influencer Partners"}
            Icon={UserPlus}
            btnLabel={"View Partners"}
          />
          <StatsCard
            title={"Followers"}
            currentCount={followersStats?.totalFollowers}
            potentialcount={followersStats?.followersGainedPastMonth}
            labelcurrent={"Current Followers"}
            labelPotential={"Followers Request"}
            Icon={Eye}
            btnLabel={"View Analytics"}
          />
          <StatsCard
            title={"My Wallet"}
            currentCount={followersStats?.totalFollowers}
            potentialcount={followersStats?.followersGainedPastMonth}
            labelcurrent={"Expires in 29 Days"}
            labelPotential={"Available Balance"}
            Icon={Wallet}
            btnLabel={"Manage Wallet"}
          />
          {/* )
          )} */}
        </div>
        <div className="items-center justify-between gap-4 space-y-4 lg:flex lg:space-y-0">
          {/* Left */}
          <div className="flex justify-between lg:justify-start gap-4">
            <Button className="text-black bg-white border border-primary rounded-full w-full lg:w-fit">
              Qoyn
            </Button>
            <Button className="text-black bg-white border border-primary rounded-full w-full lg:w-fit">
              Messages
            </Button>
          </div>

          {/* Center (Search) */}
          <div className="flex flex-1 justify-center">
            <SearchT />
          </div>

          {/* Right */}
          <div className="flex gap-4 justify-between lg:justify-end">
            <SendQoyn />
            <SendRequest />
          </div>
        </div>

        <DataTable
          data={rows}
          columns={InfluencerColumns(selectedId, setSelectedId)}
          pageSize={10}
          getRowId={(r) => r.id}
          selectedId={selectedId}
          onSelectChange={(id) => setSelectedId(id as string)}
        />
      </div>
    </div>
  );
};
