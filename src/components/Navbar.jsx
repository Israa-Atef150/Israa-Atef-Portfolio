import { useState, useEffect } from 'react'
import { Menu, X, Download, Sun, Moon } from 'lucide-react'
import useTheme from '../useTheme'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur border-border' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-0.5 font-bold text-lg mono">
          <span className="text-muted">&lt;</span>
          <span className="text-accent">Israa</span>
          <span className="text-muted">/&gt;</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:border-accent transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="/Israa_Atef_CV.pdf"
            download
            className="hidden md:inline-flex items-center gap-2 bg-accent hover:bg-accent2 transition-colors text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            Download Resume <Download size={15} />
          </a>

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-bg border-t border-border px-6 py-4 flex flex-col gap-4 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-muted hover:text-ink">
              {l.label}
            </a>
          ))}
          <a href="/Israa_Atef_CV.pdf" download className="text-accent2 font-medium">
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
