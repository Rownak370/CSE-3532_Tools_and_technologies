import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../firebase'
import AuthNavbar from '../../components/AuthNavbar'
import Footer from '../../components/Footer'

const inp = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white placeholder-gray-300 transition"

export default function Login() {
  const { state } = useLocation()
  const role = state?.role || 'patient'
  const isPatient = role === 'patient'
  const navigate = useNavigate()
  const { setRole } = useAuth()

  const [form, setForm] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // UPDATED: Now fetches the true user role from MongoDB
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      const result = await signInWithEmailAndPassword(auth, form.email, form.password)

      const response = await fetch('http://localhost:5000/api/auth/getUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firebaseUid: result.user.uid
        }),
      });

      const dbData = await response.json();

      if (!response.ok) {
        throw new Error(dbData.message || 'Failed to fetch user data from database');
      }

      localStorage.setItem('userRole', dbData.role)
      setRole(dbData.role)
      navigate(`/${dbData.role}/dashboard`)

    } catch (err) {
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Invalid email or password.')
      } else {
        setError(err.message || 'Failed to log in. Try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setError('')
    setLoading(true)
    try {
      await signInWithPopup(auth, googleProvider)
      
      localStorage.setItem('userRole', role)
      setRole(role)
      navigate(`/${role}/dashboard`)
      
    } catch (err) {
      if (err.code === 'auth/popup-closed-by-user') setError('Sign-in cancelled.')
      else setError('Google sign-in failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <AuthNavbar />
      <div className="flex-1 flex items-center justify-center p-4">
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
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${isPatient ? 'bg-teal-800' : 'bg-[#185FA5]'}`}>
                {isPatient ? (
                  <svg className="w-7 h-7 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                ) : (
                  <svg className="w-7 h-7 text-blue-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>
                  </svg>
                )}
              </div>
              <h2 className="text-white text-2xl font-semibold leading-snug mb-3">
                {isPatient ? 'Take control of your health.' : 'Streamline your practice.'}
              </h2>
              <p className="text-[#85B7EB] text-sm leading-relaxed">
                {isPatient
                  ? 'Book appointments with verified doctors, track your health history, and get reminders.'
                  : 'Manage your appointments, view patient records, and grow your practice with MediBook.'}
              </p>
            </div>
            <div className="space-y-3">
              {(isPatient
                ? ['Book in under 60 seconds', 'Verified & trusted doctors', 'Private health records']
                : ['Smart appointment calendar', 'Patient management tools', 'Secure doctor profile']
              ).map(text => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] shrink-0" />
                  <span className="text-[#B5D4F4] text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex-1 bg-white flex items-center justify-center p-8 overflow-y-auto">
            <div className="w-full max-w-sm py-4">
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-4
                ${isPatient ? 'bg-teal-50 text-teal-700' : 'bg-blue-50 text-blue-700'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${isPatient ? 'bg-teal-500' : 'bg-blue-500'}`} />
                {isPatient ? 'Patient portal' : 'Doctor portal'}
              </span>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
                  {error}
                </div>
              )}

              <div className="mb-5">
                <h1 className="text-lg font-semibold text-gray-900">Sign in</h1>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Email address</label>
                  <input type="email" required placeholder="you@example.com"
                    onChange={e => set('email', e.target.value)} className={inp} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
                  <input type="password" required placeholder="Enter your password"
                    onChange={e => set('password', e.target.value)} className={inp} />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-2.5 bg-[#185FA5] hover:bg-[#0C447C] text-white rounded-xl font-medium text-sm transition disabled:opacity-50">
                  {loading ? 'Signing in...' : 'Sign in →'}
                </button>

                <div className="relative my-1">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100" /></div>
                  <div className="relative flex justify-center"><span className="bg-white px-2 text-xs text-gray-300">or</span></div>
                </div>

                <button type="button" onClick={handleGoogleLogin} disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition disabled:opacity-50">
                  <svg width="18" height="18" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.85l6.09-6.09C34.46 3.39 29.51 1.5 24 1.5 14.82 1.5 7.01 6.98 3.44 14.78l7.08 5.5C12.3 14.08 17.67 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46.1 24.5c0-1.64-.15-3.22-.42-4.74H24v9h12.42c-.54 2.9-2.18 5.36-4.65 7.02l7.19 5.59C43.18 37.13 46.1 31.27 46.1 24.5z"/>
                    <path fill="#FBBC05" d="M10.52 28.72A14.6 14.6 0 0 1 9.5 24c0-1.64.28-3.23.77-4.72l-7.08-5.5A22.47 22.47 0 0 0 1.5 24c0 3.61.87 7.02 2.39 10.03l6.63-5.31z"/>
                    <path fill="#34A853" d="M24 46.5c5.51 0 10.14-1.83 13.51-4.95l-7.19-5.59c-1.82 1.22-4.15 1.94-6.32 1.94-6.33 0-11.7-4.58-13.48-10.78l-6.63 5.31C7.01 41.02 14.82 46.5 24 46.5z"/>
                  </svg>
                  Continue with Google
                </button>

                <p className="text-center text-sm text-gray-400 pt-1">
                  No account?{' '}
                  <Link to="/register" state={{ role }} className="text-blue-600 font-medium hover:underline">
                    Create one
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}