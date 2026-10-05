import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/test')({
  component: RouteComponent,
})

function RouteComponent() {
  const call = async (method: 'get' | 'post', path: string) => {
    try {
      const res = await api[method](path)
      console.log(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="flex gap-2 p-4">
      <Button onClick={() => call('get', '/api/test/public')}>
        GET Public
      </Button>
      <Button onClick={() => call('post', '/api/test/public')}>
        POST Public
      </Button>
      <Button variant="secondary" onClick={() => call('get', '/api/test/protected')}>
        GET Protected
      </Button>
      <Button variant="secondary" onClick={() => call('post', '/api/test/protected')}>
        POST Protected
      </Button>
    </div>
  )
}
