import { ConnectStoreComponent } from '@/routeComponents/connect-store'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/connect-store')({
  component: ConnectStoreComponent,
})
