import { Heading } from "@/components/shared/Heading";
import { Filter } from "@/routeComponents/NewInFluencer/components/Filter";
import { InfluencerCard } from "./components/InfluencerCard";

export const NewInfluencer = () => {
  return (
    <div className="container max-w-full overflow-x-clip">
      <div className="mt-6 space-y-6">
        <Heading title={"New Influencer"} />
        <Filter />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map(() => (
            <InfluencerCard />
          ))}
        </div>
      </div>
    </div>
  );
};
