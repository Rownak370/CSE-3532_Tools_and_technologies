import { useState, useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom' 
import Navbar from '../components/Navbar' 
import Footer from '../components/Footer' 


const DUMMY_DOCTORS = [
  { id: 1, name: 'Dr. Nasrin Akter', specialty: 'Cardiology', experience: '15 years', rating: 4.9, location: 'Dhaka Central Hospital', image: 'https://ui-avatars.com/api/?name=Nasrin+Akter&background=0D8ABC&color=fff' },
  { id: 2, name: 'Dr. Rafiq Islam', specialty: 'Dermatology', experience: '8 years', rating: 4.7, location: 'SkinCare Clinic', image: 'https://ui-avatars.com/api/?name=Rafiq+Islam&background=0D8ABC&color=fff' },
  { id: 3, name: 'Dr. Meher Naz', specialty: 'Pediatrics', experience: '12 years', rating: 4.8, location: 'Child Health Center', image: 'https://ui-avatars.com/api/?name=Meher+Naz&background=0D8ABC&color=fff' },
  { id: 4, name: 'Dr. Tariq Rahman', specialty: 'Neurology', experience: '20 years', rating: 5.0, location: 'Neuro Care BD', image: 'https://ui-avatars.com/api/?name=Tariq+Rahman&background=0D8ABC&color=fff' },
  { id: 5, name: 'Dr. Salma Begum', specialty: 'Cardiology', experience: '10 years', rating: 4.6, location: 'Heart & Vascular Institute', image: 'https://ui-avatars.com/api/?name=Salma+Begum&background=0D8ABC&color=fff' },
  { id: 6, name: 'Dr. Hasan Mahmud', specialty: 'Orthopedics', experience: '14 years', rating: 4.8, location: 'Bone & Joint Care', image: 'https://ui-avatars.com/api/?name=Hasan+Mahmud&background=0D8ABC&color=fff' },
]

const SPECIALTIES = ['All', 'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dental Care']

export default function FindDoctor() {
  const [searchParams] = useSearchParams()
  const urlSpecialty = searchParams.get('specialty') 
  
  const navigate = useNavigate() 

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')

  useEffect(() => {
    if (urlSpecialty && SPECIALTIES.includes(urlSpecialty)) {
      setSelectedSpecialty(urlSpecialty)
    }
  }, [urlSpecialty])

  
  const filteredDoctors = DUMMY_DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find a Doctor</h1>
          <p className="text-gray-500 mb-8">Book appointments with verified specialists across the country.</p>

          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <svg className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input 
                type="text" 
                placeholder="Search by doctor name or clinic..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition"
              />
            </div>

            <select 
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="md:w-64 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition appearance-none cursor-pointer"
            >
              {SPECIALTIES.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map(doctor => (
              <div key={doctor.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm font-medium text-blue-600">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                      <svg className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {doctor.rating} • {doctor.experience}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span className="truncate">{doctor.location}</span>
                </div>
                
                <button 
                  onClick={() => navigate(`/doctor-profile/${doctor.id}`)}
                  className="mt-auto w-full py-2.5 bg-[#185FA5] hover:bg-[#0C447C] text-white rounded-xl font-medium text-sm transition"
                >
                  Book Appointment
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-gray-100">
              <p className="text-gray-500 font-medium">No doctors found matching your criteria.</p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedSpecialty('All'); }}
                className="mt-4 text-blue-600 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}