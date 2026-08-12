import { Briefcase, Code2, Award, MapPin, CheckCircle2 } from 'lucide-react'
import { about, education, achievements, stats } from '../data'
import useReveal from '../useReveal'

const factIcons = [Briefcase, Code2, Award, MapPin]

export default function About() {
  const ref = useReveal()
  return (
    <section id="about" className="py-24 border-t border-border">
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6">
        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">About Me</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">{about.heading}</h2>

        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 mb-14">
          <div>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-muted leading-relaxed mb-4">{p}</p>
            ))}

            <ul className="grid grid-cols-2 gap-3 mb-6">
              {about.checklist.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-accent2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-surface border border-border rounded-xl p-6 mb-6">
              <div className="text-sm font-semibold mb-1">{education.degree}</div>
              <div className="text-sm text-muted mb-1">{education.school}</div>
              <div className="text-xs text-muted mono">{education.period} · Grade: {education.grade}</div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-surface border border-border rounded-xl p-5 text-center">
                  <div className="text-2xl font-extrabold gradient-text mb-1">{s.value}</div>
                  <div className="text-xs text-muted leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 content-start">
            {about.facts.map((f, i) => {
              const Icon = factIcons[i]
              return (
                <div key={f.label} className="bg-surface border border-border rounded-xl p-5">
                  <Icon size={18} className="text-accent2 mb-3" />
                  <div className="text-xs text-muted mb-1">{f.label}</div>
                  <div className="text-sm font-semibold">{f.value}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {achievements.map((a) => (
            <div key={a.title} className="bg-surface border border-border rounded-xl p-6 hover:border-accent/60 transition-colors">
              <div className="text-sm font-semibold mb-2 leading-snug">{a.title}</div>
              <div className="text-xs text-muted leading-relaxed">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
