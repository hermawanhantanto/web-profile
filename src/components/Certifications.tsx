import { AnimatedSection } from './AnimatedSection'
import { certifications } from '../data/portfolio'
import { Award } from 'lucide-react'

export function Certifications() {
  return (
    <section className="section-container py-24 lg:py-32">
      <div className="section-inner">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-12">
            <span className="chip-accent">Certifications</span>
            <div className="h-[1px] flex-1 bg-sand-300" />
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, index) => (
            <AnimatedSection key={cert} delay={100 + index * 100}>
              <div className="group p-6 bg-white border border-sand-200 rounded-2xl hover:border-copper-300 hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-10 h-10 rounded-xl bg-copper-100 flex items-center justify-center mb-4 group-hover:bg-copper-200 transition-colors">
                  <Award className="w-5 h-5 text-copper-700" />
                </div>
                <p className="text-sm font-semibold text-ink-900 leading-snug">
                  {cert}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
