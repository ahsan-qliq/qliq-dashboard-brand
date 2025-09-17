import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import KycForm from "./components/KycForm";

export const KycFormComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <KycForm />
    </OnboardingLayout>
  );
};
