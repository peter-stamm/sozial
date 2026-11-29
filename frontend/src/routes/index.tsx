import { Footer } from '@/components/Homepage/footer'
import { Navbar } from '@/components/Homepage/navbar'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <Navbar></Navbar>
      <div className="z-10 h-screen bg-[radial-gradient(ellipse_100%_30%_at_bottom,#F4A93B_0%,#000_70%)] ">
        <div className="">

        </div>

      </div>
      <div>

      </div>
      <Footer></Footer>
    </div>
  )
}
