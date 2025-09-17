import { CompetitorsIntelligence } from '@/routeComponents/competitorsIntellignece'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/competitors-intelligence')({
  component: CompetitorsIntelligence,
})

