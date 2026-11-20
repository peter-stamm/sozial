import { isLoggedIn } from '@/hooks/useAuth'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/_layout/home')({
  component: RouteComponent,
  beforeLoad: async () => {
    if (!isLoggedIn()) {
      throw redirect({
        to: "/login",
      })
    }
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/home"!</div>
}
