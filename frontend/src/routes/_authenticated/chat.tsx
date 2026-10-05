import { Button } from '@/components/ui/button'
import { handleLogout } from '@/lib/auth'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/chat')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="p-2">
      <h3>Hello "/_authenticated/chat"!</h3>
      <Button onClick={handleLogout}>Sign Out</Button>
    </div>
  )
}
