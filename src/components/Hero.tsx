import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Mail } from 'lucide-react'
import { personalInfo, contact } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function Hero() {
  const typedText = useTypewriter({
    words: ['Backend Developer', 'Cloud Engineer', 'AI Enthusiast'],
    typeSpeed: 85,
    deleteSpeed: 50,
    pauseDuration: 2400,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height
      setMousePosition({ x, y })
    }

    const section = sectionRef.current
    section?.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => section?.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center section-container pt-24 pb-16 overflow-hidden"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] bg-copper-300/25 rounded-full blur-[100px] transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px)`,
          }}
        />
        <div
          className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-teal-300/20 rounded-full blur-[120px] transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          }}
        />
        <div
          className="absolute bottom-[5%] right-[20%] w-[400px] h-[400px] bg-copper-200/30 rounded-full blur-[90px] animate-mesh-move transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
          }}
        />
        <div className="absolute inset-0 bg-grain opacity-40" />
      </div>

      <div className="section-inner relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-sand-300 shadow-sm mb-6
              transition-all duration-700 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <span className="w-2 h-2 rounded-full bg-copper-500 animate-pulse" />
            <span className="text-sm font-medium text-ink-700">
              {personalInfo.availability}
            </span>
          </div>

          <p
            className={`
              text-sm sm:text-base font-medium text-copper-600 mb-4
              transition-all duration-700 delay-100 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            Hi, I&apos;m {personalInfo.name}
          </p>

          <div
            className={`
              mb-6
              transition-all duration-700 delay-200 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] min-h-[1.2em]">
              <span className="text-copper-600 italic">{typedText}</span>
              <span className="typewriter-cursor" />
            </h1>
            <p className="sr-only">
              Backend Developer, Cloud Engineer, AI Enthusiast
            </p>
          </div>

          <p
            className={`
              text-lg sm:text-xl text-ink-600 leading-relaxed max-w-xl mb-8
              transition-all duration-700 delay-300 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            {personalInfo.headline}
          </p>

          <div
            className={`
              flex flex-wrap gap-4 mb-10
              transition-all duration-700 delay-400 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <button
              onClick={scrollToAbout}
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-ink-900 rounded-full hover:bg-copper-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore my work
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-ink-900 bg-white border border-sand-300 rounded-full hover:border-copper-400 hover:text-copper-700 transition-all duration-300"
            >
              Get in touch
            </a>
          </div>

          <div
            className={`
              flex items-center gap-5
              transition-all duration-700 delay-500 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-ink-500 hover:text-copper-700 hover:bg-copper-100 rounded-full transition-all duration-300 hover:rotate-6"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-ink-500 hover:text-copper-700 hover:bg-copper-100 rounded-full transition-all duration-300 hover:rotate-6"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="p-2.5 text-ink-500 hover:text-copper-700 hover:bg-copper-100 rounded-full transition-all duration-300 hover:rotate-6"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div
          className={`
            order-1 lg:order-2 flex justify-center lg:justify-end
            transition-all duration-1000 delay-500 ease-out
            ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}
          `}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-copper-300/50 to-teal-300/40 rounded-[2rem] rotate-6 scale-95 animate-photo-glow" />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-[2rem] overflow-hidden border-2 border-white shadow-2xl">
              <img
                src={`${import.meta.env.BASE_URL}photo-profile.png`}
                alt="Hermawan Hantanto"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white/95 backdrop-blur-sm border border-sand-200 rounded-2xl px-4 py-3 shadow-lg animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-teal-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.5 19c0-1.7-3.5-2.6-5.5-2.6S6.5 17.3 6.5 19" />
                    <circle cx="12" cy="10" r="3" />
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-ink-500 uppercase tracking-wide">Certified</p>
                  <p className="text-sm font-semibold text-ink-900">GCP Cloud Engineer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`
          absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-ink-400
          transition-all duration-700 delay-700 ease-out
          ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        `}
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-10 bg-sand-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-copper-500 animate-slide-down" />
        </div>
      </div>
    </section>
  )
}
