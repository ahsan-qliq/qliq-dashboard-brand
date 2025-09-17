import { createFileRoute } from '@tanstack/react-router';
import { ChooseLanguageComponent } from '@/routeComponents/choose-language';
import { getLanguages } from '@/api/services/onboarding.api';

export const Route = createFileRoute('/_auth/choose-language')({
  component: ChooseLanguageComponent,
  loader: async () => {
    const languages = await getLanguages();
    return {
      languages,
    };
  },
});
