import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import KnowMore from "./components/KnowMore";

export const KnowMoreComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <KnowMore />
    </OnboardingLayout>
  );
};
