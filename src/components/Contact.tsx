import { ContactForm } from './ContactForm'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-slate-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Talk to us about your team
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Questions about Business plans, security, or a migration? Send a
              note and we will get back within one business day.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-600">
              <li>Sales & demos</li>
              <li>Security questionnaires</li>
              <li>Migration help from other tools</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
