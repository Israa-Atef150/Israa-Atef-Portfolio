import { Github, Linkedin, Mail, MapPin, ArrowRight, MessageCircle, Code2, Monitor, Briefcase } from 'lucide-react'
import { profile, badges } from '../data'
import useReveal from '../useReveal'
import profileImage from '../assets/profile-image.jpg'

const iconMap = { code: Code2, monitor: Monitor, briefcase: Briefcase, pin: MapPin, dot: null }

export default function Hero() {
  const ref = useReveal()
  return (
    <section id="top" className="relative pt-40 pb-24 overflow-hidden">
      <div
        className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7C6FF0, transparent 70%)' }}
      />
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-14 items-center">
        <div className="md:col-span-3">
          <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 text-xs text-muted mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Available for Full-Time Work
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6">
            Building Thoughtful <br />
            Digital Experiences <br />
            with <span className="gradient-text">React.</span>
          </h1>

          <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-9">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 transition-colors text-white font-medium px-6 py-3 rounded-lg"
            >
              View My Work <ArrowRight size={17} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-border hover:border-accent transition-colors font-medium px-6 py-3 rounded-lg"
            >
              Contact Me <MessageCircle size={17} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted mb-10">
            <a href={profile.github.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-ink">
              <Github size={16} /> GitHub
            </a>
            <a href={profile.linkedin.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-ink">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-ink">
              <Mail size={16} /> Email
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} /> {profile.location}
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {badges.map((b) => {
              const Icon = iconMap[b.icon]
              return (
                <div key={b.label} className="flex items-center gap-3 bg-surface border border-border rounded-xl px-4 py-3">
                  {Icon ? (
                    <Icon size={16} className="text-accent2 shrink-0" />
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
                  )}
                  <div className="leading-tight whitespace-nowrap">
                    <div className="text-xs text-muted">{b.label}</div>
                    <div className="text-sm font-medium">{b.sub}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto md:col-span-2 w-full max-w-sm md:max-w-none">
          {/* Purple glow behind the image */}
          <div
            className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-60 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #7C6FF0 0%, #4c3fa8 45%, transparent 75%)' }}
          />
          <div className="relative w-full aspect-[4/5] rounded-3xl border border-border overflow-hidden shadow-glow bg-surface">
            <img
              src={profileImage}
              alt="Israa Atef — Front-End Developer"
              className="block w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-black/40 backdrop-blur border border-white/10 rounded-xl px-4 py-3">
              <div className="text-xs text-muted mono">// currently building</div>
              <div className="text-sm font-medium">React interfaces that feel effortless</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
