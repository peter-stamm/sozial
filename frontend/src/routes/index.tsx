import { motion } from "motion/react"
import { Footer } from '@/components/Homepage/footer'
import { Navbar } from '@/components/Homepage/navbar'
import { PaperTexture } from '@/components/Homepage/paperTexture'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react"
import SocialMediaCarosel from "@/components/Homepage/socialMediaCarosel"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"

const faqs = [
  {
    q: "How many social media connections does Sozial support?",
    a: "Sozial currently supports five social media platforms: YouTube, Instagram, Tiktok, Facebook, and LinkedIn",
  },
  {
    q: "How long does it take to integrate Sozial?",
    a: "In just a couple clicks, Sozial can be connected to your social media accounts, saving months of development and platform verification.",
  },
  {
    q: "Do I need to create any developer apps?",
    a: "No, we handle all the technical overhead like developer apps, rate limits, and any changes made by the social media platform.",
  },
  {
    q: "Can my AI agents use the platform?",
    a: "Yes! We provide an MCP server for your agents to utilize in addition to agent-readable documentation.",
  },
  {
    q: "How many social media accounts can I connect?",
    a: "As many as you would like! Whether it's 10, 100, or 1000, we're here to help you scale!",
  },
  {
    q: "How reliable is Sozial?",
    a: "Sozial uses only offical APIs and verified developer apps, in addition to automatic retries to ensure your content is published.",
  },
]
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
                    bg-[radial-gradient(rgba(242,239,232,0.15)_1px,transparent_1.4px)]
                    bg-size-[18px_18px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10
                    bg-[radial-gradient(ellipse_100%_30%_at_bottom,#a66609_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-0 z-10"
        />
        {/* Hero content */}
        
        <div className="absolute top-1/4 z-20 w-full ">
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-100 z-10
                      bg-[radial-gradient(ellipse_100%_30%_at_bottom,#F4A93B_0%,transparent_70%)]"
          /> */}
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
      <section id="social-media" className="text-center bg-amber-brand pb-10">
        <div className="max-w-6xl mx-auto ">
            <h2 className="text-7xl font-serif ">
              <motion.span
                className="underline"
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
            <p className="text-xl font-sans mt-6 mb-4 max-w-4xl mx-auto">
              Connect once and post forever while we handle the technical overhead. Developer apps, refresh tokens, and rate limits 
            </p>
            <hr className="mx-auto bg-white w-25 h-0.5 mb-4"/>

            {/* Social Media Site Slideshow */}
            <h3 className="font-display text-lg mt-8">Supported platforms</h3>
            <SocialMediaCarosel />
            </div>
      </section>

      {/* No Code Automation w/ Node Graph Section */}
      <section className="relative bg-black py-20 ">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0
                    bg-[radial-gradient(rgba(242,239,232,0.1)_1px,transparent_1.4px)]
                    bg-size-[18px_18px]"
        />
        <div className="relative max-w-6xl mx-auto text-left z-30">
          <div className="flex flex-row-reverse items-start justify-center gap-10">
            <div>
              <div className="h-120 w-120 bg-gray-600">

              </div>
            </div>
            <div className="py-5">
                <h2 className="text-6xl font-serif">
                  <motion.span
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="inline-block bg-amber-brand py-2 px-2 italic"
                  >
                    No Code 
                  </motion.span>{" "}
                  <motion.span
                    className={`animated-underline inline-block py-2 ${
                      textReady ? "underline-ready" : ""
                    }`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    Automations.
                  </motion.span>
                </h2>
                
              <motion.p 
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-xl font-sans font-thin my-6 leading-8 max-w-xl">
                Create, publish, and manage social media content even when you're away. 
                Define your workflows once, let automations handle the rest.
              </motion.p>
            </div>
          </div>
        </div>
        
      </section>

      {/* Developer Section */}
      <section className="bg-amber-brand">
          <div className="max-w-6xl mx-auto text-left ">
          <div className="flex items-center justify-center gap-10">
            <div>
              <div className="h-120 w-120 bg-gray-600">

              </div>
            </div>
            <div>
                <h2 className="text-6xl font-serif">
                  <motion.span
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="inline-block"
                  >
                    Developer Tools
                  </motion.span>{" "}
                  <motion.span
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="inline-block italic"
                  >
                    when you need them
                  </motion.span>
                </h2>
              <motion.p 
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-xl font-sans">
                Create, publish, and manage social media content and workflows without being present. Define once, post forever.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="relative bg-black py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0
                    bg-[radial-gradient(rgba(242,239,232,0.1)_1px,transparent_1.4px)]
                    bg-size-[18px_18px]"
        />
        <div className="relative flex items-center justify-center gap-0">

            <div className="relative z-10 max-w-5xl mx-auto py-2 ">
              <h2 className="font-serif text-5xl pl-4 border-l border-r border-solid border-white h-10">Frequently Asked Questions</h2>
              <div className=" p-4 border border-white">
                  <div className="bg-gray-200/10 px-4 py-2 border border-white">
                    {faqs.map((faq) => (
                      <div key={faq.q} className="mb-4">
                        <h3 className="font-display font-bold text-xl">{faq.q}</h3>
                        <p className="font-sans text-lg">{faq.a}</p>
                      </div>
                    ))}
                  </div>
              </div>
              
              <div className="border-l border-r border-solid border-white h-10"/>
              
            </div>

        </div>
      </section>

      <Footer />
    </div>
  )
}
