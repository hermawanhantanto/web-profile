import { useEffect, useState } from 'react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-sand-50/90 backdrop-blur-md border-b border-sand-200 py-4' : 'bg-transparent py-6'}
      `}
    >
      <nav className="section-container">
        <div className="section-inner flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-display text-xl font-semibold text-ink-900 tracking-display"
          >
            HH.
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="text-sm font-medium text-ink-600 hover:text-copper-700 transition-colors duration-300 link-underline"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => handleNavClick('#contact')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-ink-900 rounded-full hover:bg-copper-700 transition-colors duration-300"
              >
                Let's talk
              </button>
            </li>
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center text-ink-900"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`
                  block h-[2px] bg-current transition-all duration-300 origin-center
                  ${mobileOpen ? 'rotate-45 translate-y-[7.5px]' : ''}
                `}
              />
              <span
                className={`
                  block h-[2px] bg-current transition-all duration-300
                  ${mobileOpen ? 'opacity-0 scale-x-0' : ''}
                `}
              />
              <span
                className={`
                  block h-[2px] bg-current transition-all duration-300 origin-center
                  ${mobileOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}
                `}
              />
            </div>
          </button>
        </div>

        {/* Mobile nav */}
        <div
          className={`
            md:hidden absolute top-full left-0 right-0 bg-sand-50/98 backdrop-blur-md border-b border-sand-200 overflow-hidden transition-all duration-300
            ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <ul className="section-container py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="text-base font-medium text-ink-800 hover:text-copper-700 transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
