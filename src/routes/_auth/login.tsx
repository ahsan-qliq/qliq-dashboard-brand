import { LoginComponent } from '@/routeComponents/login'
import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/_auth/login')({
  component: LoginComponent,
})
