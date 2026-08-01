import User from '../models/User.js';
import Doctor from '../models/Doctor.js';

export const registerUser = async (req, res) => {
  try {
    const { 
      firebaseUid, 
      firstName, 
      lastName, 
      email, 
      role, 
      phone, 
      specialization, 
      licenseNumber 
    } = req.body;

  
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists in database' });
    }

    const user = await User.create({
      firebaseUid,
      firstName,
      lastName,
      email,
      role,
      phone
    });

  
    if (role === 'doctor') {
      await Doctor.create({
        userId: user._id, 
        specialization,
        licenseNumber
      });
    }

    res.status(201).json({
      _id: user._id,
      firebaseUid: user.firebaseUid,
      email: user.email,
      role: user.role,
      message: role === 'doctor' ? 'Doctor account and profile successfully created' : 'Patient account successfully created'
    });
    
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const { firebaseUid } = req.body;
    const user = await User.findOne({ firebaseUid });

    if (!user) {
      return res.status(404).json({ message: 'User not found in database' });
    }

    // Send back the user's profile and role
    res.status(200).json({
      _id: user._id,
      firebaseUid: user.firebaseUid,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName
    });
    
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};