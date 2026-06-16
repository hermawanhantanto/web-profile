import { Mail, Briefcase, Code2 } from 'lucide-react'
import { contact } from '../data/portfolio'
import { AnimatedSection } from './AnimatedSection'

export function Contact() {
  return (
    <section id="contact" className="section-container py-20 lg:py-28">
      <div className="section-inner">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold leading-tight mb-4">
              Let&apos;s <span className="text-copper-600 italic">connect</span>.
            </h2>
            <p className="text-ink-600 leading-relaxed mb-8">
              I&apos;m always open to discussing new opportunities, interesting projects, or just chatting about engineering. Reach out anytime.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-copper-600 text-white rounded-xl hover:bg-copper-700 transition-colors text-sm font-medium"
              >
                <Mail className="w-4 h-4" />
                Email me
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-sand-300 text-ink-700 rounded-xl hover:border-copper-300 hover:text-copper-700 transition-colors text-sm font-medium"
              >
                <Briefcase className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-sand-300 text-ink-700 rounded-xl hover:border-copper-300 hover:text-copper-700 transition-colors text-sm font-medium"
              >
                <Code2 className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
