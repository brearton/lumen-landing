import { SignupForm } from './SignupForm'

export function CTA() {
  return (
    <section id="cta" className="scroll-mt-20 pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden
          >
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-600 blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-indigo-500 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready for a calmer way to ship?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
              Join the waitlist and be first in line when Lumen opens wider
              access.
            </p>
            <SignupForm
              variant="cta"
              source="cta"
              buttonLabel="Join waitlist"
            />
            <p className="mt-4 text-sm text-slate-400">
              Or{' '}
              <a href="#contact" className="underline hover:text-white">
                contact sales
              </a>{' '}
              for Business plans.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
