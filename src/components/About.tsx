import { AnimatedSection } from './AnimatedSection'
import { personalInfo } from '../data/portfolio'

export function About() {
  return (
    <section id="about" className="section-container py-24 lg:py-32">
      <div className="section-inner">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-8">
            <span className="chip-accent">About</span>
            <div className="h-[1px] flex-1 bg-sand-300" />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <AnimatedSection delay={100}>
              <h2 className="text-4xl sm:text-5xl font-display font-semibold leading-tight mb-6">
                Built for systems that
                <span className="text-copper-600 italic"> matter</span>.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="space-y-4 text-ink-600">
                <p className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-copper-500 mt-2.5 shrink-0" />
                  <span>{personalInfo.education}</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2.5 shrink-0" />
                  <span>Based in {personalInfo.location}</span>
                </p>
              </div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-7">
            <AnimatedSection delay={150}>
              <p className="text-lg sm:text-xl text-ink-700 leading-relaxed mb-8">
                {personalInfo.shortBio}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={250}>
              <div className="p-6 sm:p-8 bg-white border border-sand-200 rounded-2xl shadow-sm">
                <h3 className="text-lg font-display font-semibold text-ink-900 mb-4">
                  What drives me
                </h3>
                <p className="text-ink-600 leading-relaxed">
                  {personalInfo.motivation}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
