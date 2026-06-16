import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: boolean
  staggerDelay?: number
}

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  stagger = false,
  staggerDelay = 80,
}: AnimatedSectionProps) {
  const [ref, isInView] = useInView<HTMLDivElement>()

  if (stagger && Array.isArray(children)) {
    return (
      <div ref={ref} className={className}>
        {children.map((child, index) => (
          <div
            key={index}
            style={{ transitionDelay: `${delay + index * staggerDelay}ms` }}
            className={`
              transition-all duration-700 ease-out
              ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
            `}
          >
            {child}
          </div>
        ))}
      </div>
    )
  }

  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <div
      ref={ref}
      style={delayStyle}
      className={`
        transition-all duration-700 ease-out
        ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
