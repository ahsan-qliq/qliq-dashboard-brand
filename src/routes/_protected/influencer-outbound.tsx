import { createFileRoute } from '@tanstack/react-router'
import { InfluencerOutbound } from '@/routeComponents/InfluencerOutbound'


export const Route = createFileRoute('/_protected/influencer-outbound')({
  component: InfluencerOutbound,
})

