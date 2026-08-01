import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import toast, { Toaster } from 'react-hot-toast'

export default function DoctorProfile() {
  const navigate = useNavigate()
  const { id } = useParams() 

  // Form State
  const [selectedDate, setSelectedDate] = useState('Saturday 1st Aug 26')
  const [formData, setFormData] = useState({
    patientName: '',
    mobile: '',
    patientEmail: '', 
    type: 'New Patient',
    gender: 'Male'
  })

  const doctor = {
    name: 'Prof. Dr. Sayed Md. Moinuddin',
    degrees: 'MBBS, MS, PHD (JAPAN) FUA MS(America) Post (Doctoral)',
    hospital: 'Chattogram Medical College Hospital (CMCH)',
    specialty: 'Neuro surgery',
    room: '509',
    address: 'Ibn Sina Diagnostic & Consultation Center Chattogram',
    contact: '01810009622, 0241356350',
    fee: '1000',
    schedule: [
      { day: 'Sat', time: '02:00PM - 03:00PM' },
      { day: 'Sun', time: '02:00PM - 03:00PM' },
      { day: 'Mon', time: '02:00PM - 03:00PM' },
      { day: 'Tue', time: '02:00PM - 03:00PM' },
      { day: 'Wed', time: '02:00PM - 03:00PM' },
      { day: 'Thu', time: '02:00PM - 03:00PM' },
    ]
  }

  const upcomingDates = [
    { date: 'Friday 31st Jul 26', available: false },
    { date: 'Saturday 1st Aug 26', available: true },
    { date: 'Sunday 2nd Aug 26', available: true },
    { date: 'Monday 3rd Aug 26', available: true },
    { date: 'Tuesday 4th Aug 26', available: true },
  ]
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const token = localStorage.getItem('token') 
    
    if (!token) {
      toast.error('Please login first to book an appointment!', {
        duration: 4000,
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      })
      
      setTimeout(() => {
        navigate('/login')
      }, 1500)
      
      return 
    }

    const appointmentPayload = {
      doctorId: '507f1f77bcf86cd799439011',
      date: selectedDate,
      patientName: formData.patientName,
      mobile: formData.mobile,
      patientEmail: formData.patientEmail,
      type: formData.type,
      gender: formData.gender
    }

    try {
      const response = await fetch('http://localhost:5000/api/appointments/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(appointmentPayload),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        toast.success('Appointment booked! Check your email for confirmation.', {
          duration: 3000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
        
        setTimeout(() => {
          navigate('/patient/dashboard')
        }, 2000);
        
      } else {
        toast.error(`Failed to book: ${data.message}`)
      }
      
    } catch (error) {
      console.error('Booking error:', error)
      toast.error('A network error occurred. Please make sure your server is running.')
    }
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
  
      <Toaster position="top-center" />

      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: DOCTOR INFO & SCHEDULE */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Doctor Header Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-6 items-start">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl shrink-0 flex items-center justify-center overflow-hidden">
               <img src={`https://ui-avatars.com/api/?name=Sayed+Moinuddin&background=0D8ABC&color=fff&size=128`} alt="Doctor" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{doctor.name}</h1>
              <p className="text-sm text-gray-500 mt-1">{doctor.degrees}</p>
              <div className="mt-3 inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">
                {doctor.specialty}
              </div>
              <p className="text-sm font-medium text-gray-700 mt-2">{doctor.hospital}</p>
            </div>
          </div>

          {/* Chamber Info */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Chamber Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div><span className="text-gray-500">Room:</span> <span className="font-medium text-blue-600">{doctor.room}</span></div>
              <div><span className="text-gray-500">Fee:</span> <span className="font-medium text-gray-900">৳{doctor.fee}</span></div>
              <div className="md:col-span-2"><span className="text-gray-500">Address:</span> <span className="font-medium text-gray-900">{doctor.address}</span></div>
              <div className="md:col-span-2"><span className="text-gray-500">Contact:</span> <span className="font-medium text-blue-600">{doctor.contact}</span></div>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Weekly Schedule</h2>
            <div className="divide-y divide-gray-50">
              {doctor.schedule.map((slot) => (
                <div key={slot.day} className="flex justify-between py-3 text-sm">
                  <span className="font-medium text-gray-700">{slot.day}</span>
                  <span className="text-gray-500">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BOOKING FORM */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Appointment Form</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Custom Date Selector */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Select Date</label>
                <div className="space-y-2">
                  {upcomingDates.map((d) => (
                    <button
                      key={d.date}
                      type="button"
                      disabled={!d.available}
                      onClick={() => setSelectedDate(d.date)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-between
                        ${!d.available ? 'bg-red-50 text-red-400 cursor-not-allowed border border-red-100' : 
                          selectedDate === d.date ? 'bg-[#185FA5] text-white shadow-md' : 
                          'bg-green-50/50 text-green-700 hover:bg-green-50 border border-green-100'}`}
                    >
                      <div className="flex items-center gap-2">
                        {selectedDate === d.date && d.available && (
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                        )}
                        {d.date}
                      </div>
                      {!d.available && <span className="text-xs">Not available</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Patient Details Inputs */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <input 
                  type="text" 
                  required
                  placeholder="Patient Name *" 
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#185FA5] text-sm"
                />
                
                <input 
                  type="tel" 
                  required
                  placeholder="Mobile *" 
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#185FA5] text-sm"
                />

                <input 
                  type="email" 
                  required
                  placeholder="Email Address *" 
                  value={formData.patientEmail}
                  onChange={(e) => setFormData({...formData, patientEmail: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#185FA5] text-sm"
                />

                <div className="grid grid-cols-2 gap-4">
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#185FA5] text-sm appearance-none"
                  >
                    <option>New Patient</option>
                    <option>Returning Patient</option>
                    <option>Follow up</option>
                  </select>

                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#185FA5] text-sm appearance-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-[#E12B4C] hover:bg-[#C82240] text-white rounded-xl font-bold text-sm transition shadow-sm"
              >
                SUBMIT
              </button>

            </form>
          </div>
        </div>

      </main>
    </div>
  )
}