import express from 'express';
import { registerUser, getUser } from '../controllers/authController.js'; 

const router = express.Router();
router.post('/register', registerUser);

router.post('/getUser', getUser);

export default router;