import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  
  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSignOut = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 w-full flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto backdrop-blur-sm bg-white/85 border-b border-gray-100">
      <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-9 h-9 bg-[#185FA5] rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        </div>
        <span className="text-[#0C447C] text-lg font-semibold tracking-tight transition-colors group-hover:text-[#185FA5]">MediBook</span>
      </div>

      <div className="hidden md:flex items-center gap-7">
        <button
          onClick={() => scrollToId('about')}
          className="text-sm text-gray-500 hover:text-[#185FA5] transition-colors"
        >
          About
        </button>

        {/* Change this inside your Navbar.jsx: */}
         <button
           onClick={() => scrollToId('find-doctor')}
           className="text-sm text-gray-500 hover:text-[#185FA5] transition-colors"
           >
  Find a Doctor
</button>

        <button
          onClick={() => scrollToId('faq')}
          className="text-sm text-gray-500 hover:text-[#185FA5] transition-colors"
        >
          FAQ
        </button>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <button
              onClick={() => navigate('/')}
              className="text-sm font-medium text-gray-500 hover:text-gray-800 transition px-2 active:scale-95"
            >
              Home
            </button>
            <button
              onClick={handleSignOut}
              className="text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] rounded-xl px-4 py-2 transition active:scale-95"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate('/role-select', { state: { action: 'login' } })}
              className="text-sm font-medium text-gray-500 hover:text-gray-800 transition px-2 active:scale-95"
            >
              Sign in
            </button>
            
            <button
              onClick={() => navigate('/role-select', { state: { action: 'register' } })}
              className="text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] rounded-xl px-4 py-2 transition active:scale-95"
            >
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  )
}