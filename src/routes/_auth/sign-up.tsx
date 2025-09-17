import { createFileRoute } from '@tanstack/react-router'
import { SignUpComponent } from '@/routeComponents/sign-up'

export const Route = createFileRoute('/_auth/sign-up')({
  component: SignUpComponent,
})

