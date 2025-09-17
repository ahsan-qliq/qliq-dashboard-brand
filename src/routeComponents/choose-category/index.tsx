import OnboardingLayout from "@/components/layouts/OnboardingLayout";
import foxdummyImg from "@/assets/images/foxdummyImg.png";
import ChooseCategory from "./components/ChooseCategory";
import { useLoaderData } from '@tanstack/react-router';
import { Route as ChooseCategoryRoute } from '@/routes/_auth/choose-category';
import type { Category } from "@/types/onboarding";


export const ChooseCategoryComponent = () => {

    const { categories } = useLoaderData({ from: ChooseCategoryRoute.id }) as {
      categories:   Category[] 
    };
  return (
    <OnboardingLayout image={foxdummyImg}>
      <ChooseCategory categories={categories} />
    </OnboardingLayout>
  );
};
