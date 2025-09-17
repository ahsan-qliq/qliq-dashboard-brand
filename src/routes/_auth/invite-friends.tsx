import { InviteFriendsComponent } from '@/routeComponents/invite-friends'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/invite-friends')({
  component: InviteFriendsComponent,
})

