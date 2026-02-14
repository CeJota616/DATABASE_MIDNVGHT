import { Router } from 'express';
import { saveUser } from '../controllers/userController.js';

const router = Router();
router.post('/users', saveUser);
export default router;