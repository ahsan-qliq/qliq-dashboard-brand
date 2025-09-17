import { KnowMoreComponent } from '@/routeComponents/know-more'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/know-more')({
  component: KnowMoreComponent,
})
