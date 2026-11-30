import { motion } from "motion/react"
import { Footer } from '@/components/Homepage/footer'
import { Navbar } from '@/components/Homepage/navbar'
import { PaperTexture } from '@/components/Homepage/paperTexture'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react"

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {

  const [textReady, setTextReady] = useState(false)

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
              <h1 className='font-serif text-8xl'>
                  <motion.span
                    className="block mb-5"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4}}
                  >
                    Social Media Made Easy.
                  </motion.span>

                  <motion.span 
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 , delay: 0.6}}
                    className='inline-block bg-amber-brand italic'
                  >
                    One Platform.
                  </motion.span>{" "}

                  <motion.span 
                    className={`animated-underline inline-block ${
                      textReady ? "underline-ready" : ""
                    }`}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    onAnimationComplete={() => setTextReady(true)}
                  >
                    Scaled for AI.
                  </motion.span>
              </h1>
            </div>
          </div>
          <div className="flex items-center justify-center text-center mt-10 text-lg font-sans max-w-4xl mx-auto leading-8">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Skip the expensive social media connectors and automatically create, publish, and manage content without code 
              at a price that keeps AI automation affordable with developer APIs when you need them. 
              
            </motion.p>
          </div>
          {/* No code required, but dev APIs included. */}
          <div className="flex items-center justify-center text-center gap-6 mt-10 text-xl font-display font-light">
            <motion.button 
              className="bg-amber-brand border-2 border-amber-500/10 py-2 px-4 text-white rounded-md hover:bg-amber-900 hover:text-gray-500 hover:border-amber-900/0"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              Start for free
            </motion.button>
            <motion.button 
              className="bg-none border-2 border-white py-2 px-4 text-white rounded-md hover:bg-amber-600 hover:text-white hover:border-amber-900/20"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              More Info
            </motion.button>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social-media" className="max-w-6xl mx-auto text-center">
            <h2 className="text-6xl font-serif">
              <motion.span
                className={`animated-underline inline-block ${
                      textReady ? "underline-ready" : ""
                    }`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                One Integration.
              </motion.span>{" "}
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="inline-block italic"
              >
                All Your Accounts.
              </motion.span>
            </h2>
            <p className="text-xl font-display">
              Connect once and post forever while we handle the technical overhead. Developer apps, refresh tokens, and rate limits 
            </p>

            {/* Social Media Site Slideshow */}
            <h3>Supported platforms</h3>
      </section>

      {/* No Code Automation w/ Node Graph Section */}
      <section>
        <h2 className="text-6xl font-serif">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="block"
            >
              No Code Automations.
            </motion.span>
          </h2>
        <p className="text-xl font-display">Create, publish, and manage social media content without even looking. Define once, </p>

      </section>

      {/* Developer Section */}
      <section>

      </section>

      {/* FAQs Section */}
      <section>

      </section>

      <Footer />
    </div>
  )
}
