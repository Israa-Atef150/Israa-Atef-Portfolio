import { MessageCircle } from 'lucide-react'
import { profile } from '../data'

export default function WhatsAppButton() {
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] transition-colors flex items-center justify-center text-white shadow-lg z-40"
    >
      <MessageCircle size={22} fill="white" strokeWidth={0} />
    </a>
  )
}
