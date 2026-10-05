import type { User } from '@/lib/auth'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

interface MyRouterContext {
  user?: User
}

export const Route = createRootRouteWithContext<MyRouterContext>()({ 
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ) 
})