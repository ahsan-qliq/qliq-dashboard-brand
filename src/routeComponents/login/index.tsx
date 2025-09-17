import OnboardingLayout from "@/components/layouts/OnboardingLayout"
import dummyImg from "@/assets/images/dummyImg.jpg"
import LoginForm from "./components/LoginForm"

export const LoginComponent = () => {
  return (
    <OnboardingLayout image={dummyImg}>
      <LoginForm />
    </OnboardingLayout>
  )
}