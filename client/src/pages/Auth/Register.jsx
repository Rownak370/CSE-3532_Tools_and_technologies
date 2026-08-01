import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth'
import { auth } from '../../firebase'
import { useAuth } from '../../context/AuthContext'
import AuthNavbar from '../../components/AuthNavbar'
import Footer from '../../components/Footer'

const inp = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white placeholder-gray-300 transition"

export default function Register() {
  const { state } = useLocation()
  const role = state?.role || 'patient'
  const isPatient = role === 'patient'
  const isDoctor = role === 'doctor'
  const navigate = useNavigate()
  const { setRole } = useAuth()

  const [form, setForm] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    
    try {
      // 1. Create the user in Firebase Auth
      const result = await createUserWithEmailAndPassword(auth, form.email, form.password)
      await updateProfile(result.user, {
        displayName: `${form.firstName} ${form.lastName}`
      })
      
    
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firebaseUid: result.user.uid, 
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          role: role,
          phone: form.phone,
          specialization: form.specialization,
          licenseNumber: form.licenseNumber
        }),
      });

      const dbData = await response.json();

      if (!response.ok) {
        throw new Error(dbData.message || 'Failed to save user to database');
      }

    
      localStorage.setItem('userRole', role)
      setRole(role)
      
    
      navigate(`/${role}/dashboard`)

    } catch (err) {
      if (err.code === 'auth/email-already-in-use') setError('Email already registered.')
      else if (err.code === 'auth/weak-password') setError('Password must be at least 6 characters.')
      else setError(err.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }
   

  if (role === 'admin') {
    return (
      <div className="flex flex-col min-h-screen bg-gray-100">
        <AuthNavbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Portal</h2>
            <p className="text-gray-500 mb-6">The administrator registration interface is currently under development.</p>
            <Link to="/" className="inline-block py-2 px-4 bg-[#185FA5] text-white rounded-xl font-medium hover:bg-[#0C447C] transition">
              Return to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <AuthNavbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl flex rounded-2xl overflow-hidden shadow-lg min-h-145">

        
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
                <h1 className="text-lg font-semibold text-gray-900">Create account</h1>
              </div>

              <form onSubmit={handleRegister} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">First name</label>
                    <input type="text" required placeholder="First"
                      onChange={e => set('firstName', e.target.value)} className={inp} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Last name</label>
                    <input type="text" required placeholder="Last"
                      onChange={e => set('lastName', e.target.value)} className={inp} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Email address</label>
                  <input type="email" required placeholder="you@example.com"
                    onChange={e => set('email', e.target.value)} className={inp} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
                    <input type="password" required placeholder="Min. 6 chars"
                      onChange={e => set('password', e.target.value)} className={inp} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Confirm</label>
                    <input type="password" required placeholder="Repeat"
                      onChange={e => set('confirm', e.target.value)} className={inp} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone number</label>
                  <input type="tel" placeholder="+880 1XXX XXXXXX"
                    onChange={e => set('phone', e.target.value)} className={inp} />
                </div>

              
                {isDoctor && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Specialization</label>
                      <input type="text" required placeholder="e.g. Cardiologist"
                        onChange={e => set('specialization', e.target.value)} className={inp} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">License Number</label>
                      <input type="text" required placeholder="Medical License No."
                        onChange={e => set('licenseNumber', e.target.value)} className={inp} />
                    </div>
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="w-full py-2.5 bg-[#185FA5] hover:bg-[#0C447C] text-white rounded-xl font-medium text-sm transition mt-2 disabled:opacity-50">
                  {loading ? 'Creating account...' : 'Create account →'}
                </button>

                <p className="text-center text-sm text-gray-400 mt-4">
                  Already have an account?{' '}
                  <Link to="/login" state={{ role }} className="text-blue-600 font-medium hover:underline">
                    Sign in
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