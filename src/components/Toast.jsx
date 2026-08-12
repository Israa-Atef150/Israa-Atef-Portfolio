import { useEffect } from 'react'
import { CheckCircle2, XCircle, X } from 'lucide-react'

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, 4500)
    return () => clearTimeout(t)
  }, [toast, onClose])

  if (!toast) return null

  const isSuccess = toast.type === 'success'

  return (
    <div className="fixed top-5 inset-x-0 z-[100] flex justify-center px-4 pointer-events-none">
      <div
        role="status"
        className={`pointer-events-auto flex items-start gap-3 max-w-md w-full bg-surface border rounded-xl shadow-lg px-4 py-3.5 animate-[toast-in_.35s_ease] ${
          isSuccess ? 'border-emerald-500/40' : 'border-red-500/40'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <XCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
        )}
        <div className="flex-1">
          <div className="text-sm font-semibold">{toast.title}</div>
          {toast.message && <div className="text-xs text-muted mt-0.5">{toast.message}</div>}
        </div>
        <button onClick={onClose} className="text-muted hover:text-ink shrink-0">
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
