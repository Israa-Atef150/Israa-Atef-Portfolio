import { useEffect, useState } from 'react'
import { ArrowUp, Github, Linkedin, MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'

const navigation = [
  { label: 'Selected Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'About Me', href: '#about' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

const whatIDo = [
  'Front-End Development',
  'React.js Applications',
  'UI/UX Design (Figma)',
  'REST API Integration',
  'Responsive Web Design',
  'Programming Instruction',
]

export default function Footer() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <footer className="border-t border-border pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-0.5 font-bold text-lg mono mb-4">
                <span className="text-muted">&lt;</span>
                <span className="text-accent">Israa</span>
                <span className="text-muted">/&gt;</span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                Front-End Developer specializing in responsive, component-based interfaces built with React and JavaScript (ES6+). Passionate about clean code and thoughtful user experiences.
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-widest uppercase text-muted mb-4">Navigation</div>
              <ul className="flex flex-col gap-3">
                {navigation.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-sm text-muted hover:text-accent2 transition-colors">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-widest uppercase text-muted mb-4">What I Do</div>
              <ul className="flex flex-col gap-3">
                {whatIDo.map((w) => (
                  <li key={w} className="text-sm text-muted">{w}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-widest uppercase text-muted mb-4">Contact Info</div>
              <ul className="flex flex-col gap-3 text-sm text-muted">
                <li className="flex items-center gap-2"><MapPin size={14} className="text-accent2 shrink-0" /> {profile.location}</li>
                <li className="flex items-center gap-2"><Phone size={14} className="text-accent2 shrink-0" /> {profile.phone}</li>
                <li className="flex items-center gap-2"><Mail size={14} className="text-accent2 shrink-0" /> {profile.email}</li>
              </ul>
              <div className="flex items-center gap-3 mt-5">
                <a href={profile.github.url} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent2 transition-colors">
                  <Github size={15} />
                </a>
                <a href={profile.linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent2 transition-colors">
                  <Linkedin size={15} />
                </a>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent2 transition-colors">
                  <MessageCircle size={15} />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent2 transition-colors">
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <span>© {new Date().getFullYear()} Israa Atef Attia. All rights reserved.</span>
            <span>Built with React &amp; Tailwind CSS.</span>
          </div>
        </div>
      </footer>

      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-accent hover:bg-accent2 transition-colors flex items-center justify-center text-white shadow-glow z-40"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  )
}
