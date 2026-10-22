import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { LoginPage } from '@/pages/LoginPage'

const loginSearchSchema = z.object({
  redirect: z.string().default('/chat').catch('/chat'),
})

export const Route = createFileRoute('/login')({
  validateSearch: loginSearchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  const { redirect } = Route.useSearch()

  return <LoginPage redirect={redirect} />
}
