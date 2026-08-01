export default function HowItWorks() {
  

  const features = [
    {
      title: 'Choose your role',
      desc: "Tell us if you're a patient looking for care or a doctor managing a practice.",
      iconBg: 'bg-teal-50', iconColor: 'text-teal-700',
      icon: <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
    },
    {
      title: 'Create your account',
      desc: "Register with your email, fill out a short profile, and you're ready to go.",
      iconBg: 'bg-blue-50', iconColor: 'text-blue-700',
      icon: <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6"/>
    },
    {
      title: 'Book or manage visits',
      desc: 'Patients book appointments in seconds. Doctors manage their calendar and patients.',
      iconBg: 'bg-amber-50', iconColor: 'text-amber-700',
      icon: <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
    },
  ]

  return (
    <section id="how" className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">How it works</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight mb-10 max-w-lg">
          Whether you're booking a visit or running a practice
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-white rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className={`w-11 h-11 rounded-xl ${f.iconBg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <svg className={`w-5 h-5 ${f.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon}
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1.5">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}