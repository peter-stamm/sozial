import { isLoggedIn } from '@/hooks/useAuth'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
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
  return (
    <div>
        <h1>Hello "/dashboard"!</h1>
        <Outlet />
    </div>
  )
}
