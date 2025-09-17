import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import InviteFriends from "./components/InviteFriends";

export const InviteFriendsComponent = () => {
  return (
    <OnboardingLayout image={foxdummyImg}>
      <InviteFriends />
    </OnboardingLayout>
  );
};
