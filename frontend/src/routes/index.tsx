import { Footer } from '@/components/Homepage/footer'
import { Navbar } from '@/components/Homepage/navbar'
import { PaperTexture } from '@/components/Homepage/paperTexture'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="bg-black">
      <Navbar />

      <PaperTexture className="z-50 opacity-[0.85] mix-blend-overlay" />

      {/* Hero */}
      <section className="relative h-screen overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0
                    bg-[radial-gradient(rgba(242,239,232,0.5)_1px,transparent_1.4px)]
                    bg-size-[18px_18px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10
                    bg-[radial-gradient(ellipse_100%_30%_at_bottom,#F4A93B_0%,transparent_70%)]"
        />
        {/* Hero content */}
        <div className="absolute top-1/4 z-20 w-full ">
          <div className='flex items-center justify-center text-center'>
            <div className='mx-auto max-w-5xl'>
              <h1 className='font-serif text-8xl'>Social Media Made Easy. <br className='mb-5'/>
                  <span className='bg-amber-brand italic'>One Platform.</span>
                  <span className='underline decoration-amber-brand ml-5'>Scaled for AI.</span>
              </h1>
            </div>
          </div>
          
        </div>
      </section>

      <Footer />
    </div>
  )
}
