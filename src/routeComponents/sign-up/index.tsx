import OnboardingLayout from "@/components/layouts/OnboardingLayout"
import dummyImg from "@/assets/images/dummyImg.jpg"
import SignUpForm from "./components/SignUpForm"


export const SignUpComponent = () => {
  return (
    <OnboardingLayout image={dummyImg}>
      <SignUpForm />
    </OnboardingLayout>
  )
}