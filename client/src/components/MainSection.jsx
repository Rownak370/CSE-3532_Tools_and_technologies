import { useEffect, useState, useRef, Fragment } from 'react'
import { useNavigate } from 'react-router-dom'

export default function MainSection() {
  const navigate = useNavigate()
  const goToRoleSelect = () => navigate('/role-select')
  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleTilt = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 10 })
  }
  const resetTilt = () => setTilt({ x: 0, y: 0 })

  const heroStats = [
    { value: '500+', label: 'Verified doctors' },
    { value: '10k+', label: 'Appointments booked' },
    { value: '4.9', label: 'Average rating' },
  ]

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-24 pb-24 md:pb-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div
        className={`motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-teal-50 text-teal-700 mb-6">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-teal-500 motion-safe:animate-ping opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-500" />
          </span>
          BMDC verified doctors
        </span>

        <h1 className="text-4xl md:text-[3.4rem] font-semibold text-[#0F172A] leading-[1.1] tracking-tight mb-5">
          Healthcare,<br />
          <span className="text-[#185FA5]">on your schedule.</span>
        </h1>

        <p className="text-base text-gray-500 leading-relaxed mb-10 max-w-md">
          Book appointments with verified doctors in under a minute, manage your visits,
          and keep your health records private and secure — all in one place.
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-10">
          <button
            onClick={goToRoleSelect}
            className="text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] rounded-xl px-5 py-3 transition active:scale-95 shadow-sm shadow-[#185FA5]/20"
          >
            Get started free
          </button>
          <button
            onClick={() => scrollToId('how')}
            className="text-sm font-medium text-[#0C447C] hover:text-[#185FA5] rounded-xl px-5 py-3 transition flex items-center gap-1.5 group"
          >
            See how it works
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-6 pt-6 border-t border-gray-100">
          {heroStats.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 && <div className="w-px h-10 bg-gray-100" />}
              <div>
                <div className="text-2xl font-semibold text-[#0C447C] tracking-tight">{s.value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* VISUAL SIDE */}
      <div
        className={`relative hidden md:block motion-safe:transition-all motion-safe:duration-700 motion-safe:delay-150 motion-safe:ease-out ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="absolute -inset-3 bg-linear-to-br from-[#185FA5]/10 to-[#5DCAA5]/10 rounded-4xl blur-xl" />
        <div
          ref={cardRef}
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
          style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          className="relative bg-[#0C447C] rounded-3xl p-8 h-80 flex flex-col justify-between shadow-xl shadow-[#0C447C]/20 ring-1 ring-white/5 transition-transform duration-200 ease-out will-change-transform"
        >
          <span className="absolute top-5 right-5 text-[10px] font-medium text-[#85B7EB] bg-white/10 px-2.5 py-1 rounded-full">
            Patient view
          </span>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-800 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div>
              <div className="text-white text-sm font-medium">Dr. Aisha Rahman</div>
              <div className="text-[#85B7EB] text-xs flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#5DCAA5] motion-safe:animate-ping opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5DCAA5]" />
                </span>
                Cardiologist · Available today
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {['10:00 AM', '11:30 AM', '2:00 PM'].map((time, i) => (
              <div
                key={time}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-200 hover:translate-x-1 ${
                  i === 1 ? 'bg-[#185FA5]' : 'bg-[#0E3A66] hover:bg-[#123F70]'
                }`}
              >
                <span className="text-sm text-white">{time}</span>
                <span className={`text-xs ${i === 1 ? 'text-white' : 'text-[#85B7EB]'}`}>
                  {i === 1 ? 'Selected' : 'Open'}
                </span>
              </div>
            ))}
          </div>

          <div className="w-full py-2.5 bg-[#5DCAA5] rounded-xl text-sm font-medium text-[#0C447C] text-center transition-transform duration-200 hover:scale-[1.02]">
            Confirm appointment
          </div>
        </div>

        <div
          className={`absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3 border border-gray-100 motion-safe:transition-all motion-safe:duration-700 motion-safe:delay-300 motion-safe:ease-out ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-800">Appointment confirmed</div>
            <div className="text-xs text-gray-400">Reminder sent to your phone</div>
          </div>
        </div>
      </div>
    </section>
  )
}
