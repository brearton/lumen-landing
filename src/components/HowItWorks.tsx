const steps = [
  {
    step: '01',
    title: 'Create your workspace',
    description:
      'Invite your team in minutes. Import existing projects or start fresh with templates.',
  },
  {
    step: '02',
    title: 'Connect the work',
    description:
      'Link tasks to docs, owners, and milestones so everyone knows what matters this week.',
  },
  {
    step: '03',
    title: 'Ship with confidence',
    description:
      'Track progress, resolve blockers early, and keep stakeholders aligned without meetings.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-slate-100 bg-slate-50/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Up and running in an afternoon
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            No multi-week rollout. No training video marathon. Just a clear path
            from chaos to clarity.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="text-sm font-semibold text-brand-600">
                {item.step}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
