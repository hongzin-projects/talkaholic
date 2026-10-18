import { createFileRoute } from '@tanstack/react-router'
import { LoginPage } from '@/pages/LoginPage'

export const Route = createFileRoute('/login')({
  validateSearch: (search) => ({
    redirect: (search.redirect as string) || '/chat',
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { redirect } = Route.useSearch()

  return <LoginPage redirect={redirect} />
}
