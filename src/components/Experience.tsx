import { AnimatedSection } from './AnimatedSection'
import { experiences } from '../data/portfolio'

export function Experience() {
  return (
    <section id="experience" className="section-container py-24 lg:py-32 bg-sand-100/50">
      <div className="section-inner">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-16">
            <span className="chip-accent">Experience</span>
            <div className="h-[1px] flex-1 bg-sand-300" />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <AnimatedSection delay={100}>
              <h2 className="text-4xl sm:text-5xl font-display font-semibold leading-tight sticky top-28">
                From first commit to
                <span className="text-copper-600 italic"> production</span>.
              </h2>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.title} delay={150 + index * 100}>
                <article className="group relative p-6 sm:p-8 bg-white border border-sand-200 rounded-2xl hover:border-copper-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-display font-semibold text-ink-900 mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-medium text-copper-600">{exp.company}</p>
                    </div>
                    <span className="inline-flex px-3 py-1 rounded-full bg-sand-100 text-xs font-mono text-ink-600 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-ink-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
