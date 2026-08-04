const quotes = [
  {
    quote:
      'We cut our weekly status meeting in half. Lumen made ownership obvious and updates actually useful.',
    name: 'Maya Chen',
    role: 'Head of Product, Helix',
  },
  {
    quote:
      'Finally a tool that doesn’t feel like another full-time job. Our eng team adopted it in a day.',
    name: 'Jordan Blake',
    role: 'CTO, Orbit Labs',
  },
  {
    quote:
      'Search alone was worth it. We stopped losing decisions in Slack threads and drive folders.',
    name: 'Priya Nair',
    role: 'Design Lead, Fieldnote',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Customers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Teams that ship with less noise
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm leading-relaxed text-slate-700">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-slate-900">
                  {item.name}
                </p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
