import { useNavigate } from 'react-router-dom'

export default function DoctorDashboardPreview() {
  const navigate = useNavigate()
  const goToRoleSelect = () => navigate('/role-select')

  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Mock dashboard */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
              <span className="w-2.5 h-2.5 rounded-full bg-red-300"/>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300"/>
              <span className="w-2.5 h-2.5 rounded-full bg-green-300"/>
              <span className="ml-3 text-xs text-gray-400 bg-white border border-gray-100 rounded-full px-3 py-1">medibook.app/doctor</span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">Good morning, Dr. Rahman</p>
                  <p className="text-xs text-gray-400">8 appointments today</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center text-xs font-semibold text-teal-700">AR</div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[['8', "Today's patients"], ['3', 'Pending'], ['4.9', 'Avg rating']].map(([v, l]) => (
                  <div key={l} className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-semibold text-[#0C447C]">{v}</p>
                    <p className="text-[10px] text-gray-400">{l}</p>
                  </div>
                ))}
              </div>

              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Today's schedule</p>
              <div className="space-y-2 mb-5">
                {[
                  ['9:00 AM', 'Nusrat Jahan', 'Checked in', 'bg-teal-50 text-teal-700'],
                  ['10:30 AM', 'Rashed Karim', 'Confirmed', 'bg-blue-50 text-blue-700'],
                  ['1:00 PM', 'Mahira Akter', 'Confirmed', 'bg-blue-50 text-blue-700'],
                ].map(([time, name, status, cls]) => (
                  <div key={time} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-700 w-16 shrink-0">{time}</span>
                      <span className="text-gray-500">{name}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${cls}`}>{status}</span>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50/60 border border-amber-100 rounded-xl p-3.5 mb-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-semibold text-amber-700 uppercase tracking-wide">Pending approval</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-700">Tasnim Sultana</p>
                    <p className="text-xs text-gray-400">Requested Thu, 4:30 PM</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="text-[10px] font-medium text-white bg-[#5DCAA5] rounded-lg px-2.5 py-1.5 transition hover:opacity-90">Accept</button>
                    <button className="text-[10px] font-medium text-gray-500 border border-gray-200 rounded-lg px-2.5 py-1.5 transition hover:bg-gray-50">Decline</button>
                  </div>
                </div>
              </div>

              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Availability</p>
              <div className="flex items-center gap-1.5">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span
                    key={i}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-medium ${
                      i < 5 ? 'bg-[#185FA5] text-white' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {d}
                  </span>
                ))}
                <span className="text-[10px] text-gray-400 ml-2">9:00 AM – 5:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Doctor dashboard</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] tracking-tight mb-5 max-w-md">
            Run your practice without the busywork
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-7 max-w-md">
            Doctors get a single screen to see who's coming in, who's waiting on approval,
            and when they're actually free — so the schedule manages itself.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              'Patient management with full visit history',
              'Schedule management across the week',
              'Approve or decline appointment requests',
              'Set availability and consultation hours',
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
            Explore doctor dashboard
          </button>
        </div>
      </div>
    </section>
  )
}