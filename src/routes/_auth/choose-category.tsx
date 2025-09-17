import { getCategories } from '@/api/services/onboarding.api';
import { ChooseCategoryComponent } from '@/routeComponents/choose-category';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/choose-category')({
  loader: async () => {
    const categories = await getCategories();
    return { categories };
  },
  component: ChooseCategoryComponent,
});
