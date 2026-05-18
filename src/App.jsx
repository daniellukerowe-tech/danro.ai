import { useEffect, useState } from "react"
import founderPhoto from "./assets/dan.jpg"

function App() {

  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {

    const sections = document.querySelectorAll("section")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        threshold: 0.5,
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }

  }, [])

  return (
    <div className="relative bg-black text-white min-h-screen overflow-hidden flex">

      {/* Background Glow */}
      <div className="fixed top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-green-400/10 blur-[180px] rounded-full pointer-events-none"></div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-[220px] border-r border-white/5 px-8 py-10 bg-black/60 backdrop-blur-xl z-50">

        <h1 className="text-xl font-medium tracking-tight text-white/90 mb-16">
          danro.ai
        </h1>

        <nav className="flex flex-col gap-6">

          <a
            href="#about"
            className={`transition text-sm tracking-wide ${
              activeSection === "about"
                ? "text-green-200"
                : "text-zinc-500 hover:text-green-200"
            }`}
          >
            About Us
          </a>

          <a
            href="#services"
            className={`transition text-sm tracking-wide ${
              activeSection === "services"
                ? "text-green-200"
                : "text-zinc-500 hover:text-green-200"
            }`}
          >
            Services
          </a>

          <a
            href="#reviews"
            className={`transition text-sm tracking-wide ${
              activeSection === "reviews"
                ? "text-green-200"
                : "text-zinc-500 hover:text-green-200"
            }`}
          >
            Reviews
          </a>

          <a
            href="#contact"
            className={`transition text-sm tracking-wide ${
              activeSection === "contact"
                ? "text-green-200"
                : "text-zinc-500 hover:text-green-200"
            }`}
          >
            Contact
          </a>

          <a
            href="#blog"
            className={`transition text-sm tracking-wide ${
              activeSection === "blog"
                ? "text-green-200"
                : "text-zinc-500 hover:text-green-200"
            }`}
          >
            Blog
          </a>

        </nav>

      </aside>

      {/* Main Content */}
      <main className="ml-[220px] w-full">

        {/* HERO */}
        <section
          id="hero"
          className="min-h-screen flex flex-col items-center justify-center px-6"
        >

          <p className="text-[42px] md:text-[56px] font-medium tracking-tight text-green-200/40 mb-12 text-center max-w-3xl leading-tight">
            Integrating business and AI.
          </p>

          {/* AI Card */}
          <div className="w-full max-w-md">

            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[36px] p-5 shadow-[0_0_80px_rgba(34,197,94,0.08)]">

              <div className="flex items-center gap-3 mb-6">

                <div className="relative">

                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>

                  <div className="absolute inset-0 rounded-full bg-green-400 blur-sm opacity-60"></div>

                </div>

                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  Danro AI Assistant
                </p>

              </div>

              <div className="space-y-4">

                <div className="bg-black/40 border border-white/5 rounded-3xl px-4 py-3 max-w-[80%]">
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Can AI help automate customer enquiries for my business?
                  </p>
                </div>

                <div className="bg-white text-black rounded-3xl px-4 py-3 max-w-[85%] ml-auto">
                  <p className="text-sm leading-relaxed">
                    Absolutely. AI assistants can qualify leads, answer FAQs and improve response times instantly.
                  </p>
                </div>

              </div>

              <div className="mt-6 flex items-center justify-between bg-black/30 border border-white/5 rounded-full px-5 py-3">

                <p className="text-zinc-500 text-sm">
                  Ask Danro AI...
                </p>

                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-sm">
                  ↑
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="min-h-screen flex items-center px-16"
        >

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

            <div>

              <p className="text-sm uppercase tracking-[0.2em] text-green-300/50 mb-6">
                About Danro AI
              </p>

              <h2 className="text-5xl md:text-6xl leading-tight tracking-tight mb-10 text-green-200/40">
                Helping businesses modernise through AI.
              </h2>

              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed max-w-xl">

                <p>
                  Hi, I’m Dan — founder of danro.ai.
                </p>

                <p>
                  Based in Swansea, we help businesses modernise through AI-powered websites, automation and intelligent digital systems.
                </p>

                <p>
                  Our goal is simple: helping bridge the gap between traditional business operations and modern AI technology in a practical and approachable way.
                </p>

              </div>

            </div>

            <div className="flex justify-center">

              <img
                src={founderPhoto}
                alt="Founder"
                className="w-[320px] h-[420px] object-cover rounded-[36px] border border-white/10 shadow-[0_0_80px_rgba(34,197,94,0.08)]"
              />

            </div>

          </div>

        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="min-h-screen flex items-center px-16"
        >

          <div className="max-w-5xl mx-auto">

            <p className="text-sm uppercase tracking-[0.2em] text-green-300/50 mb-6">
              Services
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight tracking-tight mb-10 text-green-200/40">
              Modern AI services for local businesses.
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
              AI assistants, website design and intelligent automation designed to help businesses modernise and improve customer experience.
            </p>

          </div>

        </section>

        {/* REVIEWS */}
        <section
          id="reviews"
          className="min-h-screen flex items-center px-16"
        >

          <div className="max-w-5xl mx-auto">

            <p className="text-sm uppercase tracking-[0.2em] text-green-300/50 mb-6">
              Reviews
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight tracking-tight mb-10 text-green-200/40">
              Trusted by modern businesses.
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
              Helping businesses improve digital experiences through modern websites and AI integration.
            </p>

          </div>

        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="min-h-screen flex items-center px-16"
        >

          <div className="max-w-5xl mx-auto">

            <p className="text-sm uppercase tracking-[0.2em] text-green-300/50 mb-6">
              Contact
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight tracking-tight mb-10 text-green-200/40">
              Let’s build something modern.
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
              Based in Swansea, UK — working locally and remotely with businesses looking to modernise through AI.
            </p>

          </div>

        </section>

        {/* BLOG */}
        <section
          id="blog"
          className="min-h-screen flex items-center px-16"
        >

          <div className="max-w-5xl mx-auto">

            <p className="text-sm uppercase tracking-[0.2em] text-green-300/50 mb-6">
              Blog
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight tracking-tight mb-10 text-green-200/40">
              Thoughts on AI and modern business.
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
              Exploring AI, automation, website design and the future of modern digital business.
            </p>

          </div>

        </section>

      </main>

    </div>
  )
}

export default App