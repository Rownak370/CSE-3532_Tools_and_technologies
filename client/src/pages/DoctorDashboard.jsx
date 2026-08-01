import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function DoctorDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* HEADER SECTION */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Schedule</h1>
            <p className="text-sm text-gray-500 mt-1">Welcome back, Dr. {user?.name || 'Doctor'}</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* NEW HOME BUTTON */}
            <Link to="/" 
              className="text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-xl transition-all shadow-sm">
              Home
            </Link>
            
            {/* UPGRADED SIGN OUT BUTTON */}
            <button onClick={handleLogout}
              className="text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] px-4 py-2 rounded-xl transition-all shadow-sm">
              Sign out
            </button>
          </div>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[['8', "Today's patients"], ['24', 'This week'], ['4.8', 'Rating']].map(([n, l]) => (
            <div key={l} className="bg-white border border-gray-100 shadow-sm rounded-2xl p-5 hover:shadow-md transition-shadow">
              <div className="text-3xl font-bold text-gray-900">{n}</div>
              <div className="text-sm font-medium text-gray-400 mt-1">{l}</div>
            </div>
          ))}
        </div>

        {/* PATIENTS LIST */}
        <div className="mb-4">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">
            Today's patients
          </h2>
          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl divide-y divide-gray-50 overflow-hidden">
            {[
              { name: 'Fatima Khanam', detail: 'Patient · 28F', time: '10:00 AM', status: 'Next up', color: 'blue'  },
              { name: 'Tanvir Ahmed',  detail: 'Patient · 45M', time: '10:30 AM', status: 'Confirmed', color: 'green' },
              { name: 'Rina Begum',    detail: 'Patient · 33F', time: '11:15 AM', status: 'Confirmed', color: 'green' },
            ].map(a => (
              <div key={a.name} className="flex items-center px-5 py-4 gap-4 hover:bg-gray-50/50 transition-colors">
                <div className={`w-2.5 h-2.5 rounded-full shrink-0
                  ${a.color === 'blue' ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]'}`} />
                
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900">{a.name}</div>
                  <div className="text-xs font-medium text-gray-500 mt-0.5">{a.detail}</div>
                </div>
                
                <div className="text-right">
                  <div className="text-xs font-semibold text-gray-600 mb-1.5">{a.time}</div>
                  <span className={`inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-full
                    ${a.color === 'blue' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-green-50 text-green-700 border border-green-100'}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}