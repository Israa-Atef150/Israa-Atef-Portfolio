import { experience } from '../data'
import useReveal from '../useReveal'

export default function Experience() {
  const ref = useReveal()
  return (
    <section id="experience" className="py-24 border-t border-border">
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6">
        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Experience</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">My Work Experience</h2>

        <div className="flex flex-col gap-5">
          {experience.map((e) => (
            <div key={e.role} className="bg-surface border border-border rounded-2xl p-7 hover:border-accent/50 transition-colors">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <span className="text-xs text-gold mono">{e.period}</span>
              </div>
              <div className="text-sm text-accent2 mb-4">{e.org}</div>
              <ul className="space-y-2">
                {e.bullets.map((b, i) => (
                  <li key={i} className="text-sm text-muted leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-accent">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
