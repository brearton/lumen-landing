import {
  LayoutDashboard,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react'

const features = [
  {
    icon: LayoutDashboard,
    title: 'One calm workspace',
    description:
      'Projects, docs, and decisions live side by side—no more tab chaos or lost context.',
  },
  {
    icon: Zap,
    title: 'Fast by default',
    description:
      'Keyboard-first flows and instant search so you never wait on the tool to keep up.',
  },
  {
    icon: MessageSquare,
    title: 'Async-friendly updates',
    description:
      'Clear threads and status updates that respect deep work instead of constant pings.',
  },
  {
    icon: Search,
    title: 'Find anything in seconds',
    description:
      'Universal search across tasks, docs, and comments—so nothing slips through the cracks.',
  },
  {
    icon: Sparkles,
    title: 'Smart summaries',
    description:
      'Catch up on a project in one glance with automatic digests of what changed.',
  },
  {
    icon: Shield,
    title: 'Enterprise-ready security',
    description:
      'SSO, roles, and audit logs so your security team can sleep at night.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Everything your team needs. Nothing it doesn’t.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Built for focused product teams who want clarity without complexity.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
