import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Linkedin, Github, Send, MessageCircle, Loader2 } from 'lucide-react'
import { profile } from '../data'
import useReveal from '../useReveal'
import Toast from './Toast'
import { playSuccessChime } from '../sound'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setToast({
        type: 'error',
        title: 'Email service not configured',
        message: 'Missing EmailJS keys — check your .env file.',
      })
      return
    }

    setSending(true)
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: profile.email,
        },
        { publicKey: PUBLIC_KEY }
      )
      setToast({
        type: 'success',
        title: 'Message sent successfully!',
        message: `Thanks ${form.name || ''}, I'll get back to you soon.`,
      })
      playSuccessChime()
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setToast({
        type: 'error',
        title: 'Message failed to send',
        message: 'Please try again or email me directly.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-24 border-t border-border">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6">
        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Contact</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-muted max-w-xl mb-12 leading-relaxed">
          I'm currently available for freelance work and full-time opportunities. If you have a project that needs some thoughtful front-end work, I'd love to hear about it.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-4">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-accent/60 transition-colors">
              <Mail size={18} className="text-accent2" />
              <div>
                <div className="text-xs text-muted">Email</div>
                <div className="text-sm font-medium">{profile.email}</div>
              </div>
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-accent/60 transition-colors">
              <MessageCircle size={18} className="text-accent2" />
              <div>
                <div className="text-xs text-muted">WhatsApp — message me directly</div>
                <div className="text-sm font-medium">{profile.phone}</div>
              </div>
            </a>
            <a href={profile.linkedin.url} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-accent/60 transition-colors">
              <Linkedin size={18} className="text-accent2" />
              <div>
                <div className="text-xs text-muted">LinkedIn</div>
                <div className="text-sm font-medium">{profile.linkedin.label}</div>
              </div>
            </a>
            <a href={profile.github.url} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-accent/60 transition-colors">
              <Github size={18} className="text-accent2" />
              <div>
                <div className="text-xs text-muted">GitHub</div>
                <div className="text-sm font-medium">{profile.github.label}</div>
              </div>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-xl p-6 flex flex-col gap-4">
            <div>
              <label className="text-xs text-muted block mb-2">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name"
                className="w-full bg-surface2 border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted block mb-2">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full bg-surface2 border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted block mb-2">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full bg-surface2 border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-white font-medium px-6 py-3 rounded-lg mt-2"
            >
              {sending ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
