import { useNavigate } from 'react-router-dom'

export default function ServicesSection() {
  const navigate = useNavigate()

  const services = [
    {
      name: 'Cardiology',
      desc: 'Heart health checkups, diagnostics & ongoing cardiac care.',
      iconBg: 'bg-red-50', iconColor: 'text-red-600',
      icon: <path d="M12 20s-7-4.35-9.5-8.5C.5 8 2 4.5 5.5 4.5c2 0 3.5 1.2 4.5 2.7 1-1.5 2.5-2.7 4.5-2.7 3.5 0 5 3.5 3 7C19 15.65 12 20 12 20z"/>,
    },
    {
      name: 'Dermatology',
      desc: 'Skin, hair & nail care from licensed dermatologists.',
      iconBg: 'bg-teal-50', iconColor: 'text-teal-700',
      icon: <path d="M12 2.5s6 6.3 6 10.8a6 6 0 0 1-12 0c0-4.5 6-10.8 6-10.8z"/>,
    },
    {
      name: 'Neurology',
      desc: 'Diagnosis & treatment for brain & nervous system conditions.',
      iconBg: 'bg-purple-50', iconColor: 'text-purple-600',
      icon: <path d="M3 12h4l2 8 4-16 2 8h6"/>,
    },
    {
      name: 'Pediatrics',
      desc: 'Compassionate, gentle care for infants, children & teens.',
      iconBg: 'bg-amber-50', iconColor: 'text-amber-700',
      icon: <><circle cx="12" cy="12" r="9"/><path d="M8.5 13.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/><path d="M9 9.5h.01M15 9.5h.01"/></>,
    },
    {
      name: 'Orthopedics',
      desc: 'Bone, joint & muscle treatment plus rehabilitation plans.',
      iconBg: 'bg-blue-50', iconColor: 'text-blue-700',
      icon: <g transform="rotate(45 12 12)"><rect x="9" y="6.5" width="6" height="11" rx="3"/><circle cx="12" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/></g>,
    },
    {
      name: 'Dental Care',
      desc: 'Routine checkups, cosmetic & restorative dentistry.',
      iconBg: 'bg-green-50', iconColor: 'text-green-600',
      icon: <path d="M12 21c-1.1 0-1.8-1-2.1-2.3C9.5 17 9 14.5 9 12c0-1.5-.5-2.5-1.5-3.3C6.5 7.8 6 6.6 6 5.3 6 3.5 7.5 2 9.5 2c1.1 0 1.8.6 2.5 1.2.7-.6 1.4-1.2 2.5-1.2 2 0 3.5 1.5 3.5 3.3 0 1.3-.5 2.5-1.5 3.4-1 .8-1.5 1.8-1.5 3.3 0 2.5-.5 5-.9 6.7-.3 1.3-1 2.3-2.1 2.3Z"/>,
    },
  ]

  return (
    <section id="services" className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Medical services</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight max-w-lg">
              Specialist care, organized by what you need
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.name}
              className="group bg-white rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <svg className={`w-5 h-5 ${s.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1.5">{s.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">{s.count}</span>
                
                {/* UPDATED BUTTON HERE */}
                <button
                  onClick={() => navigate(`/find-doctor?specialty=${s.name}`)}
                  className="text-xs font-medium text-[#185FA5] flex items-center gap-1 group/btn"
                >
                  Explore
                  <svg className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7"/>
                  </svg>
                </button>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}