import OnboardingLayout from "@/components/layouts/OnboardingLayout"
import dummyImg from "@/assets/images/dummyImg.jpg"
import ClaimProfileForm from "./components/ClaimProfileForm"

export const ClaimProfileComponent = () => {
  return (
    <OnboardingLayout image={dummyImg}>
      <ClaimProfileForm />
    </OnboardingLayout>
  )
}