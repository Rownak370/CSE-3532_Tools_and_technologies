export default function AboutSection() {

  const aboutPoints = [
    {
      title: 'Security',
      desc: 'Every record and message is encrypted, so sensitive health information stays between you and your doctor.',
      iconBg: 'bg-blue-50', iconColor: 'text-blue-700',
      icon: <><path d="M12 3 4 6v6c0 4.5 3.5 7.5 8 9 4.5-1.5 8-4.5 8-9V6l-8-3Z"/><path d="M9 12l2 2 4-4"/></>,
    },
    {
      title: 'Convenience',
      desc: 'Book, reschedule, or check the status of a visit in under a minute — no phone calls, no waiting rooms.',
      iconBg: 'bg-teal-50', iconColor: 'text-teal-700',
      icon: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></>,
    },
    {
      title: 'Accessibility',
      desc: 'MediBook works on any device, so finding the right doctor is never more than a tap away.',
      iconBg: 'bg-amber-50', iconColor: 'text-amber-700',
      icon: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 4 5.7 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.7-4-9s1.5-6.5 4-9Z"/></>,
    },
  ]

  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">About MediBook</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight mb-5 max-w-md">
            One platform, built to connect care on both sides
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-9 max-w-md">
            MediBook brings patients and doctors onto a single, secure platform. Patients find
            verified specialists and book visits in seconds. Doctors manage their schedule,
            approvals and patient history without the back-and-forth of phone calls or paperwork.
          </p>

          <div className="space-y-6">
            {aboutPoints.map((p) => (
              <div key={p.title} className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${p.iconBg} flex items-center justify-center shrink-0`}>
                  <svg className={`w-4.5 h-4.5 ${p.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {p.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient <-> MediBook <-> Doctor diagram */}
        <div className="relative">
          <div className="relative bg-gray-50 rounded-3xl border border-gray-100 p-8 md:p-10">
            <div className="absolute left-1/2 top-16 bottom-16 w-px bg-gray-200 -translate-x-1/2" />

            <div className="relative z-10 flex items-center gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-10">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">Patient</div>
                <div className="text-xs text-gray-400">Searches & books a visit</div>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 mx-auto w-fit bg-[#0C447C] rounded-2xl shadow-md px-4 py-3 mb-10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#5DCAA5] motion-safe:animate-ping opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5DCAA5]" />
              </span>
              <span className="text-xs font-medium text-white whitespace-nowrap">Matched securely, in real time</span>
            </div>

            <div className="relative z-10 flex items-center gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-teal-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">Doctor</div>
                <div className="text-xs text-gray-400">Confirms & manages the visit</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}