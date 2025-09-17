import { getInfluencers } from '@/api/services/onboarding.api';
import { ChooseInfluencersComponent } from '@/routeComponents/choose-influencers';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/choose-influencers')({
  loader: async () => {
    const influencers = await getInfluencers();
    return { influencers };
  },
  component: ChooseInfluencersComponent,
});
