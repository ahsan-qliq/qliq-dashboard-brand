import { createFileRoute } from '@tanstack/react-router'
import { ForgetPasswordComponent } from '@/routeComponents/forget-password'

export const Route = createFileRoute('/_auth/forget-password')({
  component: ForgetPasswordComponent,
})
