import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function RoleSelect() {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  // Check if the user clicked "Sign in" from the Navbar
  const isLoginFlow = location.state?.action === 'login'

  const handleContinue = () => {
    // Dynamically route to either login or register based on how they got here
    const targetRoute = isLoginFlow ? '/login' : '/register'
    navigate(targetRoute, { state: { role: selected } })
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl flex rounded-2xl overflow-hidden shadow-lg min-h-145">

        {/* LEFT PANEL */}
        <div className="hidden md:flex w-5/12 bg-[#0C447C] flex-col justify-between p-10">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-9 h-9 bg-[#185FA5] rounded-xl flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <span className="text-white text-lg font-semibold">MediBook</span>
            </div>
            <h2 className="text-white text-3xl font-semibold leading-snug mb-4">
              Your health,<br />managed simply.
            </h2>
            <p className="text-[#85B7EB] text-sm leading-relaxed">
              Book appointments, manage your schedule, and connect with patients — all in one place.
            </p>
          </div>

          <div className="space-y-3">
            {[
              '500+ verified doctors',
              'Book appointments in 60 seconds',
              'Secure & private health records',
            ].map(text => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] shrink-0" />
                <span className="text-[#B5D4F4] text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 bg-white flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
 
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Who are you?</h1>
            <p className="text-sm text-gray-400 mb-8">
              Choose your role to continue.
            </p>

            <div className="space-y-3 mb-6">
              {[
                { id: 'patient', label: 'Patient',  desc: 'Book appointments & manage health',        iconBg: 'bg-teal-50',  iconColor: 'text-teal-700' },
                { id: 'doctor',  label: 'Doctor',   desc: 'Manage schedule & patient appointments',    iconBg: 'bg-blue-50',  iconColor: 'text-blue-700' },
                { id: 'admin',   label: 'Admin',    desc: 'Manage doctors, users & appointments',      iconBg: 'bg-gray-100', iconColor: 'text-gray-700'},
              ].map(r => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all
                    ${selected === r.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'}`}
                >
                  <div className={`w-11 h-11 rounded-xl ${r.iconBg} flex items-center justify-center shrink-0`}>
                    {r.id === 'patient' ? (
                    <svg
                       className={`w-5 h-5 ${r.iconColor}`}
                       viewBox="0 0 24 24"
                       fill="none"
                       stroke="currentColor"
                       strokeWidth="2"
                       strokeLinecap="round"
                       strokeLinejoin="round"
                      >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                    </svg>
                      ) : r.id === 'doctor' ? (
                    <svg
                      className={`w-5 h-5 ${r.iconColor}`}
                       viewBox="0 0 24 24"
                       fill="none"
                       stroke="currentColor"
                       strokeWidth="2"
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       >
                      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                      <circle cx="20" cy="10" r="2" />
                      </svg>
                       ) : (
                      <svg
                     className={`w-5 h-5 ${r.iconColor}`}
                     viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                  </svg>
                   )}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm font-semibold ${selected === r.id ? 'text-blue-800' : 'text-gray-800'}`}>
                      {r.label}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{r.desc}</div>
                  </div>
                  <svg className={`w-4 h-4 shrink-0 transition-colors ${selected === r.id ? 'text-blue-600' : 'text-gray-300'}`}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </button>
              ))}
            </div>

            {/* DYNAMIC CONTINUE BUTTON */}
            <div className="space-y-3">
              <button
                disabled={!selected}
                onClick={handleContinue}
                className="w-full py-3 rounded-xl bg-[#185FA5] hover:bg-[#0C447C] text-white font-medium text-sm transition disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                Continue →
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 mt-5">
              {['BMDC verified', 'SSL secured', 'Private & safe'].map((t, i) => (
                <div key={t} className="flex items-center gap-2">
                  {i > 0 && <div className="w-1 h-1 rounded-full bg-gray-300" />}
                  <span className="text-xs text-gray-400">{t}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}