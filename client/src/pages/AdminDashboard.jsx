import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import toast, { Toaster } from 'react-hot-toast'

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAllAppointments = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/appointments/all');
        const data = await response.json();

        if (response.ok) {
          setAppointments(data.appointments);
        } else {
          toast.error('Failed to load appointments');
        }
      } catch (error) {
        console.error('Error:', error);
        toast.error('Server connection failed');
      } finally {
        setLoading(false);
      }
    };

    fetchAllAppointments();
  }, []);

  // 2. Handle updating status to database
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/appointments/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (response.ok) {
        // Update the UI instantly
        setAppointments(appointments.map(apt => 
          apt._id === id ? { ...apt, status: newStatus } : apt
        ));
        toast.success(`Appointment marked as ${newStatus}`);
      } else {
        toast.error(data.message || 'Failed to update');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Network error occurred');
    }
  }

  const totalAppointments = appointments.length
  const pendingAppointments = appointments.filter(a => a.status === 'Pending').length
  const totalRevenue = appointments.reduce((sum, a) => sum + (a.status === 'Confirmed' ? 1000 : 0), 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-center" />
      
      <main className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Overview</h1>

        {/* 📊 KPI METRICS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{totalAppointments}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Pending Action</p>
            <p className="text-3xl font-bold text-[#E12B4C] mt-2">{pendingAppointments}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Confirmed Revenue</p>
            <p className="text-3xl font-bold text-[#185FA5] mt-2">৳{totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-lg font-bold text-gray-900">Recent Appointments</h2>
          </div>
          
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-10 text-center text-gray-500">Loading database records...</div>
            ) : appointments.length === 0 ? (
               <div className="p-10 text-center text-gray-500">No appointments found in the database.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Patient</th>
                    <th className="px-6 py-4 font-medium">Contact</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {appointments.map((apt) => (
                    <tr key={apt._id} className="hover:bg-gray-50/50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{apt.patientName}</td>
                      <td className="px-6 py-4 text-gray-600">{apt.mobile}</td>
                      <td className="px-6 py-4 text-gray-600">{apt.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                          apt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {apt.status || 'Pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button 
                          onClick={() => handleStatusChange(apt._id, 'Confirmed')}
                          disabled={apt.status === 'Confirmed'}
                          className="px-3 py-1.5 bg-[#185FA5] hover:bg-[#0C447C] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-medium rounded-lg transition"
                        >
                          Confirm
                        </button>
                        <button 
                          onClick={() => handleStatusChange(apt._id, 'Cancelled')}
                          disabled={apt.status === 'Cancelled'}
                          className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 text-xs font-medium rounded-lg transition"
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </main>
    </div>
  )
}