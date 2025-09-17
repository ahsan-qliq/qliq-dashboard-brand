import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import AssitantScreen from "./components/AssitantScreen";

export const VirtualAssistantComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <AssitantScreen />
    </OnboardingLayout>
  );
};
