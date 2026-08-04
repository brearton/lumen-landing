import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'For individuals and small experiments.',
    features: [
      'Up to 3 members',
      'Unlimited personal projects',
      'Basic search',
      'Community support',
    ],
    cta: 'Get started',
    highlighted: false,
  },
  {
    name: 'Team',
    price: '$16',
    period: 'per user / month',
    description: 'For product teams that ship every week.',
    features: [
      'Unlimited members',
      'Shared workspaces',
      'Smart summaries',
      'Priority support',
      'Integrations',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '$32',
    period: 'per user / month',
    description: 'Security and scale for growing orgs.',
    features: [
      'Everything in Team',
      'SSO & SCIM',
      'Advanced roles',
      'Audit logs',
      'Dedicated success',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-y border-slate-100 bg-slate-50/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Simple plans that grow with you
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start free. Upgrade when your team is ready—no surprise seats.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                plan.highlighted
                  ? 'border-brand-500 ring-2 ring-brand-500/20'
                  : 'border-slate-200'
              }`}
            >
              {plan.highlighted && (
                <span className="mb-3 w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-900">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{plan.description}</p>
              <p className="mt-6">
                <span className="text-4xl font-semibold tracking-tight text-slate-900">
                  {plan.price}
                </span>
                <span className="ml-1 text-sm text-slate-500">{plan.period}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.name === 'Business' ? '#contact' : '#cta'}
                className={`mt-8 block rounded-full px-4 py-2.5 text-center text-sm font-semibold transition ${
                  plan.highlighted
                    ? 'bg-brand-600 text-white hover:bg-brand-700'
                    : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
