import OnboardingLayout from '@/components/layouts/OnboardingLayout';
import foxdummyImg from '@/assets/images/foxdummyImg.png';
import ChooseLanguage from './components/ChooseLanguage';
import { useLoaderData } from '@tanstack/react-router';
import { Route as ChooseLanguagaeRoute } from '@/routes/_auth/choose-language';
import type { Language } from '@/types/onboarding';

export const ChooseLanguageComponent = () => {
  const { languages } = useLoaderData({ from: ChooseLanguagaeRoute.id }) as {
    languages: { data: Language[] };
  };
  return (
    <OnboardingLayout image={foxdummyImg}>
      <ChooseLanguage languages={languages.data} />
    </OnboardingLayout>
  );
};
