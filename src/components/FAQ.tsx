import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Can I try Lumen before paying?',
    a: 'Yes. Every plan includes a 14-day free trial of Team features. Starter stays free forever for small teams.',
  },
  {
    q: 'How does billing work?',
    a: 'You pay per active user, billed monthly or annually. Downgrade or cancel anytime from your workspace settings.',
  },
  {
    q: 'Do you support SSO?',
    a: 'SSO and SCIM are available on the Business plan. We support major identity providers out of the box.',
  },
  {
    q: 'Can we import from other tools?',
    a: 'Yes. Import projects and tasks from popular tools, or use CSV. Our team can help with larger migrations.',
  },
  {
    q: 'Is my data secure?',
    a: 'Data is encrypted in transit and at rest. Business customers get audit logs, role-based access, and SSO.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
