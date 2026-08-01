import { useNavigate } from 'react-router-dom'

export default function AuthNavbar() {
  const navigate = useNavigate()

  return (
    <nav className="sticky top-0 z-50 flex items-center gap-6 px-6 md:px-12 py-5 w-full backdrop-blur-sm bg-white/85 border-b border-gray-100">
      <div
        className="flex items-center gap-3 group cursor-pointer"
        onClick={() => navigate('/')}
      >
        <div className="w-9 h-9 bg-[#185FA5] rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        </div>
        <span className="text-[#0C447C] text-lg font-semibold tracking-tight transition-colors group-hover:text-[#185FA5]">MediBook</span>
      </div>

      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-[#185FA5] hover:bg-[#0C447C] rounded-xl px-4 py-2 transition active:scale-95"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M3 12l9-9 9 9M5 10v10a1 1 0 0 0 1 1h3v-6h6v6h3a1 1 0 0 0 1-1V10"/>
        </svg>
        Home
      </button>
    </nav>
  )
}