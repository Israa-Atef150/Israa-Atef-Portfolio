import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data'
import useReveal from '../useReveal'

export default function Projects() {
  const ref = useReveal()
  return (
    <section id="work" className="py-24 border-t border-border">
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Featured Projects</div>
            <h2 className="text-3xl md:text-4xl font-bold">Selected Work</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="bg-surface border border-border rounded-2xl overflow-hidden flex flex-col hover:border-accent/50 transition-colors">
              <div className="h-44 relative" style={{ background: p.cover }}>
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-gold mono mb-1">{p.subtitle}</div>
                <h3 className="text-lg font-semibold mb-3">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[11px] bg-surface2 border border-border rounded-full px-3 py-1 text-muted">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 transition-colors text-white text-sm font-medium px-4 py-2 rounded-lg"
                    >
                      {p.demoLabel || 'Live Demo'} <ExternalLink size={14} />
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-border hover:border-accent transition-colors text-sm font-medium px-4 py-2 rounded-lg"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
