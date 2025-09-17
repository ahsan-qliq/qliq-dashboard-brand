import { KycFormComponent } from '@/routeComponents/kyc'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/kyc')({
  component: KycFormComponent,
})
