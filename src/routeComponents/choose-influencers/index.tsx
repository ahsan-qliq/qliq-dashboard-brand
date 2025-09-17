import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import ChooseInfluencers from "./components/ChooseInfluencers";
import type { Influencer } from "@/types/influencer";
import { useLoaderData } from "@tanstack/react-router";
import { Route as ChooseInfluencersRoute } from "@/routes/_auth/choose-influencers";

export const ChooseInfluencersComponent = () => { 
  const  {influencers}  = useLoaderData({ from: ChooseInfluencersRoute.id }) as { influencers: Influencer[] };
  return (
    <OnboardingLayout image={foxdummyImg}>
      <ChooseInfluencers influencers={influencers} />
    </OnboardingLayout>
  );
};
