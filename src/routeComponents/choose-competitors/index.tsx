import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import ChooseCompetitors from "./components/ChooseCompetitors";

export const ChooseCompetitorsComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <ChooseCompetitors />
    </OnboardingLayout>
  );
};
