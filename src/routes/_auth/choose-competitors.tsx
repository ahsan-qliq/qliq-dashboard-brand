import { ChooseCompetitorsComponent } from '@/routeComponents/choose-competitors'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/choose-competitors')({
  component: ChooseCompetitorsComponent,
})
