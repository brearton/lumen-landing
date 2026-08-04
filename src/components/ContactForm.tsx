import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { sendContact } from '../lib/api'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  )
  const [feedback, setFeedback] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setFeedback('')

    const result = await sendContact({
      name: name.trim() || undefined,
      email: email.trim(),
      message: message.trim(),
    })

    if (result.ok) {
      setStatus('success')
      setFeedback(
        (result.data as { message?: string }).message ||
          'Message received. We will reply soon.',
      )
      setName('')
      setEmail('')
      setMessage('')
      return
    }

    setStatus('error')
    setFeedback(result.error)
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-6 text-emerald-900"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">Message sent</p>
            <p className="mt-1 text-sm text-emerald-800">{feedback}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none ring-brand-500 focus:ring-2"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none ring-brand-500 focus:ring-2"
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none ring-brand-500 focus:ring-2"
          placeholder="Tell us about your team and what you need..."
        />
      </div>
      {status === 'error' && (
        <p className="text-sm text-red-600" role="alert">
          {feedback}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
      >
        {status === 'loading' ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          'Send message'
        )}
      </button>
    </form>
  )
}
