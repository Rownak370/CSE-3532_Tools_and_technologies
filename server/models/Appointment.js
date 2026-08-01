import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Doctor', 
    required: true
  },
  patientName: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    required: true
  },
  patientEmail: { 
    type: String, 
    required: true
  },
  date: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'New Patient'
  },
  gender: {
    type: String
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending'
  }
}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

// This is the crucial line that fixes your error!
export default Appointment;