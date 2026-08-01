import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import toast, { Toaster } from 'react-hot-toast'

export default function PatientDashboard() {
  const navigate = useNavigate()
  
  // State for appointments and loading status
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch appointments when the dashboard loads
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem('token')
        
        const response = await fetch('http://localhost:5000/api/appointments/my-appointments', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        })

        const data = await response.json()

        if (response.ok) {
          setAppointments(data.appointments || [])
        } else {
          toast.error(data.message || 'Failed to load appointments')
        }
      } catch (error) {
        console.error('Error fetching appointments:', error)
        toast.error('Could not connect to server to fetch appointments.')
      } finally {
        setLoading(false)
      }
    }

    fetchAppointments()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-center" />
      
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">My Dashboard</h1>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading your appointments...</div>
        ) : appointments.length === 0 ? (
          
          <div className="bg-white rounded-2xl p-10 md:p-16 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-blue-50 text-[#185FA5] rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No Upcoming Appointments</h2>
            <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
              You haven't booked any doctor appointments yet. Find the right specialist for your needs and schedule your first visit today.
            </p>
            
            <button 
              onClick={() => {
                const section = document.getElementById('find-doctor');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/');
                  setTimeout(() => {
                    document.getElementById('find-doctor')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="px-8 py-3.5 bg-[#185FA5] hover:bg-[#124a82] text-white rounded-xl font-bold text-sm transition shadow-md flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              Search for a Doctor
            </button>
          </div>

        ) : (
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((apt) => (
              <div key={apt._id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">
                    {apt.type}
                  </span>
                  <span className="text-xs font-medium text-gray-400">{apt.status}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Patient: {apt.patientName}</h3>
                <p className="text-sm text-gray-600">📅 Date: <span className="font-medium">{apt.date}</span></p>
                <p className="text-sm text-gray-600">📞 Mobile: <span className="font-medium">{apt.mobile}</span></p>
                <p className="text-sm text-gray-600">✉️ Email: <span className="font-medium">{apt.patientEmail}</span></p>
              </div>
            ))}
          </div>

        )}
      </main>
    </div>
  )
}