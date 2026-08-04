import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { joinWaitlist } from '../lib/api'

type Variant = 'hero' | 'cta' | 'inline'

type Props = {
  variant?: Variant
  source?: string
  plan?: string
  buttonLabel?: string
}

export function SignupForm({
  variant = 'inline',
  source = 'waitlist',
  plan,
  buttonLabel = 'Start free trial',
}: Props) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  )
  const [message, setMessage] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const result = await joinWaitlist({
      email: email.trim(),
      name: name.trim() || undefined,
      source,
      plan,
    })

    if (result.ok) {
      setStatus('success')
      setMessage(
        (result.data as { message?: string }).message ||
          'You are on the list. We will be in touch soon.',
      )
      setEmail('')
      setName('')
      return
    }

    setStatus('error')
    setMessage(result.error)
  }

  if (status === 'success') {
    const successBox =
      variant === 'cta'
        ? 'rounded-2xl border border-white/20 bg-white/10 px-6 py-8 text-left text-white'
        : 'rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-6 text-left text-emerald-900'

    return (
      <div className={successBox} role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">You are on the list</p>
            <p
              className={`mt-1 text-sm ${variant === 'cta' ? 'text-slate-200' : 'text-emerald-800'}`}
            >
              {message}
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'hero') {
    return (
      <form
        onSubmit={onSubmit}
        className="mx-auto mt-10 w-full max-w-xl"
        noValidate
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="hero-email">
            Work email
          </label>
          <input
            id="hero-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-900 shadow-sm outline-none ring-brand-500 placeholder:text-slate-400 focus:ring-2"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'loading' ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <>
                {buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
        {status === 'error' && (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {message}
          </p>
        )}
        <p className="mt-4 text-sm text-slate-500">
          No credit card · Join the waitlist · We never spam
        </p>
      </form>
    )
  }

  if (variant === 'cta') {
    return (
      <form
        onSubmit={onSubmit}
        className="relative mx-auto mt-8 w-full max-w-lg"
        noValidate
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="cta-email">
            Work email
          </label>
          <input
            id="cta-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-slate-600 bg-slate-800/80 px-5 py-3 text-sm text-white outline-none ring-white placeholder:text-slate-400 focus:ring-2"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'loading' ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <>
                {buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
        {status === 'error' && (
          <p className="mt-3 text-sm text-red-300" role="alert">
            {message}
          </p>
        )}
      </form>
    )
  }

  // inline (pricing / contact-style)
  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div>
        <label
          htmlFor={`name-${source}-${plan || 'default'}`}
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Name (optional)
        </label>
        <input
          id={`name-${source}-${plan || 'default'}`}
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2"
        />
      </div>
      <div>
        <label
          htmlFor={`email-${source}-${plan || 'default'}`}
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Work email
        </label>
        <input
          id={`email-${source}-${plan || 'default'}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2"
          placeholder="you@company.com"
        />
      </div>
      {status === 'error' && (
        <p className="text-sm text-red-600" role="alert">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
      >
        {status === 'loading' ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          buttonLabel
        )}
      </button>
    </form>
  )
}
