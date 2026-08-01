import { useNavigate } from 'react-router-dom'

export default function PatientDashboardPreview() {
  const navigate = useNavigate()
  const goToRoleSelect = () => navigate('/role-select')
  

  return (
    <section className="bg-gray-50 py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="order-2 md:order-1">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Patient dashboard</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight mb-5 max-w-md">
            Every visit, record and reminder in one place
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-7 max-w-md">
            Patients get a clear view of what's coming up and what's already happened — no
            digging through messages or old paperwork to find the details that matter.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              'Upcoming appointments with one-tap reschedule',
              'Full appointment history with visit status',
              'Editable profile & contact details',
              'Medical records stored securely, ready to download',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                <svg className="w-4.5 h-4.5 text-[#5DCAA5] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <button
            onClick={goToRoleSelect}
            className="text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] rounded-xl px-5 py-3 transition active:scale-95"
          >
            Explore patient dashboard
          </button>
        </div>

        {/* Mock dashboard */}
        <div className="order-1 md:order-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
              <span className="w-2.5 h-2.5 rounded-full bg-red-300"/>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300"/>
              <span className="w-2.5 h-2.5 rounded-full bg-green-300"/>
              <span className="ml-3 text-xs text-gray-400 bg-white border border-gray-100 rounded-full px-3 py-1">medibook.app/patient</span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">Welcome back, Mahira</p>
                  <p className="text-xs text-gray-400">Tuesday, 23 June</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-xs font-semibold text-blue-700">MA</div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[['2', 'Upcoming'], ['14', 'Completed'], ['6', 'Records']].map(([v, l]) => (
                  <div key={l} className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-semibold text-[#0C447C]">{v}</p>
                    <p className="text-[10px] text-gray-400">{l}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wide">Upcoming appointment</span>
                  <span className="text-[10px] bg-white text-blue-700 px-2 py-0.5 rounded-full">Video call</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#185FA5] to-[#5DCAA5] flex items-center justify-center text-white text-xs font-semibold shrink-0">SA</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#0F172A]">Dr. Sara Ahmed · Cardiology</p>
                    <p className="text-xs text-gray-500">Thu, 25 June · 10:00 AM</p>
                  </div>
                </div>
              </div>

              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Recent appointments</p>
              <div className="space-y-2 mb-5">
                {[
                  ['Dr. Farah Hossain', 'Dermatology', '12 Jun', 'Completed', 'bg-teal-50 text-teal-700'],
                  ['Dr. Tanvir Alam', 'Orthopedics', '02 Jun', 'Completed', 'bg-teal-50 text-teal-700'],
                  ['Dr. Imran Chowdhury', 'Neurology', '28 May', 'Cancelled', 'bg-red-50 text-red-600'],
                ].map(([name, spec, date, status, cls]) => (
                  <div key={name} className="flex items-center justify-between text-xs">
                    <div>
                      <p className="font-medium text-gray-700">{name}</p>
                      <p className="text-gray-400">{spec} · {date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${cls}`}>{status}</span>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Profile completion</span>
                  <span className="text-[10px] font-medium text-gray-600">80%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-[#5DCAA5] rounded-full"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}