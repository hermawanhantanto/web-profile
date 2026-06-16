import { AnimatedSection } from './AnimatedSection'
import { projects } from '../data/portfolio'

export function Projects() {
  return (
    <section id="projects" className="section-container py-24 lg:py-32">
      <div className="section-inner">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-6">
            <span className="chip-accent">Selected Work</span>
            <div className="h-[1px] flex-1 bg-sand-300" />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <AnimatedSection delay={100}>
            <h2 className="text-4xl sm:text-5xl font-display font-semibold leading-tight">
              Projects that show
              <span className="text-copper-600 italic"> depth</span>
              <br />
              over decoration.
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-lg text-ink-600 leading-relaxed lg:pt-4">
              Every project below represents a real engineering challenge: legacy systems, financial automation, cloud infrastructure, and AI integration. These are the problems I love solving.
            </p>
          </AnimatedSection>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.number} delay={100 + index * 80}>
              <article className="group relative grid lg:grid-cols-12 gap-6 lg:gap-10 p-6 sm:p-8 bg-white border border-sand-200 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-copper-200/60 via-teal-200/40 to-copper-200/60 animate-border-gradient" />
                  <div className="absolute inset-[1px] rounded-2xl bg-white" />
                </div>

                <div className="relative lg:col-span-1">
                  <span className="font-mono text-2xl font-semibold text-sand-300 group-hover:text-copper-400 transition-colors">
                    {project.number}
                  </span>
                </div>

                <div className="relative lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="chip">{project.category}</span>
                    <span className="chip-accent">{project.type}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-semibold text-ink-900 mb-3 group-hover:text-copper-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm font-medium text-copper-600 mb-4">{project.role}</p>

                  <p className="text-ink-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="relative lg:col-span-4 flex flex-col justify-start">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wide text-ink-400 mb-3">Disciplines</p>
                    <div className="flex flex-wrap gap-2">
                      {project.disciplines.map((discipline) => (
                        <span
                          key={discipline}
                          className="px-3 py-1.5 text-xs font-medium text-ink-700 bg-sand-100 rounded-lg border border-sand-200 group-hover:bg-copper-50 group-hover:border-copper-200 transition-colors duration-300"
                        >
                          {discipline}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <p className="text-sm text-ink-600 leading-relaxed mt-12 text-center max-w-2xl mx-auto">
          Above is a curated selection, not the full list. I&apos;ve also worked on several other production systems and features.
        </p>
      </div>
    </section>
  )
}
