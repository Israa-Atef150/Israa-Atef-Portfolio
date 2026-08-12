import { Award, ExternalLink, FolderOpen } from 'lucide-react'
import { certifications, languages, certificatesDriveUrl } from '../data'
import useReveal from '../useReveal'
import qrCode from '../assets/certificates-qr.png'

export default function Certificates() {
  const ref = useReveal()
  return (
    <section id="certificates" className="py-24 border-t border-border">
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6">
        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Certificates</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Professional Certifications</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
          {certifications.map((c) => (
            <div key={c.title} className="bg-surface border border-border rounded-xl p-6 hover:border-accent/50 transition-colors">
              <Award size={18} className="text-accent2 mb-4" />
              <div className="text-xs text-gold mono mb-2">{c.org}</div>
              <div className="text-sm font-semibold mb-2 leading-snug">{c.title}</div>
              <div className="text-xs text-muted">Issued: {c.date}</div>
            </div>
          ))}

          <div className="bg-surface border border-border rounded-xl p-6 flex flex-col sm:flex-row items-center gap-5 sm:col-span-2 md:col-span-3">
            <div className="bg-white p-2 rounded-lg shrink-0">
              <img src={qrCode} alt="QR code to certificates folder" className="w-24 h-24 object-contain" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold mb-1">
                <FolderOpen size={16} className="text-accent2" /> All Certificates &amp; Documents
              </div>
              <p className="text-xs text-muted leading-relaxed mb-4">
                Scan the QR code or use the button below to view every certificate on Google Drive.
              </p>
              <a
                href={certificatesDriveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
              >
                Open Drive Folder <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Languages</div>
        <div className="flex flex-wrap gap-4">
          {languages.map((l) => (
            <div key={l.name} className="bg-surface border border-border rounded-lg px-5 py-3">
              <span className="text-sm font-medium">{l.name}</span>
              <span className="text-xs text-muted"> — {l.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
