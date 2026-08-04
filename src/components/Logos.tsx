const companies = ['Northwind', 'Helix', 'Papertrail', 'Orbit Labs', 'Fieldnote']

export function Logos() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-500">
          Trusted by product teams at growing companies
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {companies.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold tracking-tight text-slate-300"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
