import { Play } from 'lucide-react'
import { SignupForm } from './SignupForm'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-brand-100/60 blur-3xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-indigo-100/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Now in public beta
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Ship work faster with a workspace that stays out of the way
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Lumen brings plans, docs, and decisions into one calm place—so your
            team spends less time searching and more time building.
          </p>

          <SignupForm variant="hero" source="hero" buttonLabel="Join waitlist" />

          <div className="mt-4">
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              <Play className="h-4 w-4" />
              See how it works
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="ml-3 text-xs font-medium text-slate-400">
                app.lumen.dev
              </span>
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-12 sm:p-6">
              <aside className="hidden space-y-2 rounded-xl bg-slate-50 p-4 sm:col-span-3 sm:block">
                {['Home', 'Projects', 'Docs', 'Inbox', 'Settings'].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-sm ${
                        i === 1
                          ? 'bg-white font-medium text-slate-900 shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      {item}
                    </div>
                  ),
                )}
              </aside>
              <div className="space-y-4 sm:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Project
                    </p>
                    <p className="text-lg font-semibold text-slate-900">
                      Launch Q3 roadmap
                    </p>
                  </div>
                  <div className="flex -space-x-2">
                    {['#c7d2fe', '#a5b4fc', '#818cf8', '#6366f1'].map(
                      (color, i) => (
                        <span
                          key={color}
                          className="h-8 w-8 rounded-full border-2 border-white"
                          style={{ backgroundColor: color }}
                          title={`Team member ${i + 1}`}
                        />
                      ),
                    )}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: 'In progress',
                      count: 8,
                      tone: 'bg-brand-50 text-brand-700',
                    },
                    {
                      label: 'Review',
                      count: 3,
                      tone: 'bg-amber-50 text-amber-700',
                    },
                    {
                      label: 'Done',
                      count: 21,
                      tone: 'bg-emerald-50 text-emerald-700',
                    },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                    >
                      <p className="text-sm text-slate-500">{card.label}</p>
                      <p className="mt-1 text-2xl font-semibold text-slate-900">
                        {card.count}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${card.tone}`}
                      >
                        This week
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    { title: 'Finalize pricing page copy', tag: 'Design' },
                    { title: 'Ship onboarding checklist', tag: 'Product' },
                    { title: 'Customer interview notes', tag: 'Research' },
                  ].map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-4 w-4 rounded border border-slate-300" />
                        <span className="text-sm font-medium text-slate-800">
                          {row.title}
                        </span>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
