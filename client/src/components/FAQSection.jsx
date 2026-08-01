import { useState } from 'react'


export default function FAQSection() {
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    {
      q: 'Is my medical information secure on MediBook?',
      a: 'Yes. All records, messages and appointment details are encrypted in transit and at rest, and only you and your treating doctor can view your medical history.',
    },
    {
      q: 'How do I book an appointment with a doctor?',
      a: 'Create a free patient account, search by specialty or doctor name, choose an open time slot, and confirm — most patients complete a booking in under a minute.',
    },
    {
      q: 'Can doctors set their own availability?',
      a: 'Yes. Doctors manage their own weekly schedule, block out unavailable hours, and approve or decline incoming appointment requests from their dashboard.',
    },
    {
      q: 'What happens if I need to cancel or reschedule?',
      a: 'You can cancel or reschedule directly from your patient dashboard up until the cutoff set by your doctor, and the slot is released for other patients automatically.',
    },
    {
      q: 'Is MediBook free to use for patients?',
      a: 'Creating an account, searching for doctors and booking appointments is free for patients. Any consultation fees are set by individual doctors and shown before you confirm.',
    },
    {
      q: 'How are doctors verified on the platform?',
      a: "Every doctor's registration is checked against BMDC records before their profile goes live, so patients only ever book with verified, licensed professionals.",
    },
  ]

  return (
    <section id="faq" className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 text-center">FAQ</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight mb-10 text-center">
          Questions, answered
        </h2>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const open = openFaq === i
            return (
              <div key={item.q} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                  aria-expanded={open}
                >
                  <span className="text-sm font-medium text-[#0F172A]">{item.q}</span>
                  <svg
                    className={`w-4.5 h-4.5 text-gray-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="text-sm text-gray-500 leading-relaxed px-5 pb-4">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}