import { AnimatedSection } from './AnimatedSection'
import { skills } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="section-container py-24 lg:py-32 bg-sand-100/50">
      <div className="section-inner">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-16">
            <span className="chip-accent">Toolkit</span>
            <div className="h-[1px] flex-1 bg-sand-300" />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <AnimatedSection delay={100}>
              <h2 className="text-4xl sm:text-5xl font-display font-semibold leading-tight mb-6">
                Tools I use to
                <span className="text-copper-600 italic"> build & ship</span>.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-ink-600 leading-relaxed">
                My stack is built around type safety, cloud scalability, and clean developer experience. I reach for the right tool, not the trendiest one.
              </p>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {skills.map((group, groupIndex) => (
              <AnimatedSection key={group.category} delay={150 + groupIndex * 80}>
                <div className="p-6 bg-white border border-sand-200 rounded-2xl h-full hover:border-copper-300 transition-colors duration-300">
                  <h3 className="text-sm font-mono uppercase tracking-wide text-ink-400 mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        style={{ transitionDelay: `${skillIndex * 40}ms` }}
                        className="skill-tag px-3 py-1.5 text-sm font-medium text-ink-800 bg-sand-100 rounded-lg border border-sand-200 hover:bg-copper-100 hover:border-copper-200 hover:text-copper-800 hover:scale-105 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
