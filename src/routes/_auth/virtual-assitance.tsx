import { createFileRoute } from '@tanstack/react-router'
import {VirtualAssistantComponent} from '@/routeComponents/virtual-assistant'

export const Route = createFileRoute('/_auth/virtual-assitance')({
  component: VirtualAssistantComponent
})
