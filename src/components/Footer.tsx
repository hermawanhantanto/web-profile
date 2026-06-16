import { AnimatedSection } from './AnimatedSection'
import { personalInfo, contact } from '../data/portfolio'
import { Mail, ArrowUpRight } from 'lucide-react'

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

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="section-container py-24 lg:py-32 bg-ink-900 text-white">
      <div className="section-inner">
        <AnimatedSection>
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-medium text-sand-100 mb-8">
              <span className="w-2 h-2 rounded-full bg-copper-400 animate-pulse" />
              Available for new opportunities
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold leading-tight mb-6">
              <span className="block">Let&apos;s build something</span>
              <span className="block text-copper-400 italic">meaningful.</span>
            </h2>

            <p className="text-lg text-sand-300 leading-relaxed mb-10">
              I'm always open to discussing engineering, cloud architecture, and ambitious product ideas. Reach out and let's start a conversation.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex items-center gap-3 text-xl sm:text-2xl font-display font-semibold text-white hover:text-copper-300 transition-colors duration-300"
            >
              {contact.email}
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 pt-10 border-t border-white/10">
            <div>
              <p className="font-display text-2xl font-semibold mb-1">{personalInfo.name}</p>
              <p className="text-sm text-sand-400">{personalInfo.role}</p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-sand-300 hover:bg-copper-600 hover:text-white hover:border-copper-500 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-sand-300 hover:bg-copper-600 hover:text-white hover:border-copper-500 transition-all duration-300"
                aria-label="GitHub"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-sand-300 hover:bg-copper-600 hover:text-white hover:border-copper-500 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-sand-500">
            <p>© {currentYear} {personalInfo.name}</p>
            <p className="font-mono">Yogyakarta, Indonesia</p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  )
}
