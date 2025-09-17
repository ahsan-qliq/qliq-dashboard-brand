import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import ConnectStore from "./components/ConnectStore";

export const ConnectStoreComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <ConnectStore />
    </OnboardingLayout>
  );
};
