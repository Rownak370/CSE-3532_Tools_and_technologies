
import express from 'express';
import { 
  createAppointment, 
  getMyAppointments, 
  updateAppointmentStatus, 
  getAllAppointments 
} from '../controllers/appointmentController.js';

const router = express.Router();

router.post('/book', createAppointment);
router.get('/my-appointments', getMyAppointments);
router.put('/:id/status', updateAppointmentStatus); 
router.get('/all', getAllAppointments); 

export default router;