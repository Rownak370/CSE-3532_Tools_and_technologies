import Appointment from '../models/Appointment.js';
import nodemailer from 'nodemailer';

export const createAppointment = async (req, res) => {
  try {

    const { doctorId, patientName, mobile, patientEmail, date, type, gender } = req.body;

  
    const newAppointment = new Appointment({
      doctor: doctorId, 
      patientName,
      mobile,
      patientEmail,
      date,
      type,
      gender
    });
    
    await newAppointment.save();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

  
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patientEmail,
      subject: 'Appointment Confirmation - MediBook',
      html: `
        <h2>Appointment Confirmed!</h2>
        <p>Hello <strong>${patientName}</strong>,</p>
        <p>Your appointment on <strong>${date}</strong> has been successfully booked.</p>
        <p>Thank you for choosing MediBook!</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ 
      success: true, 
      message: 'Appointment booked and email sent successfully!' 
    });

  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      appointments 
    });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server Error', 
      error: error.message 
    });
  }
};
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      appointments 
    });
  } catch (error) {
    console.error('Error fetching all appointments:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server Error', 
      error: error.message 
    });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params; 
    const { status } = req.body; 

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true } 
    );

    if (!updatedAppointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.status(200).json({
      success: true,
      message: `Appointment status updated to ${status}`,
      updatedAppointment
    });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};