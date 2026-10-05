import { buttonVariants } from '@/components/ui/button'
import { getLoginUrl } from '@/lib/auth'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
  validateSearch: (search) => ({
    redirect: (search.redirect as string) || '/chat',
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { redirect } = Route.useSearch()

  return (
    <div className="p-2">
      <h3>Hello "/login"!</h3>
      <a href={getLoginUrl(redirect)} className={buttonVariants()}>
        Sign in with Google
      </a>
    </div>
  )
}
