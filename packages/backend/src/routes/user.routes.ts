
import { Router } from 'express';
import { register, login, resetPasswordController } from '../controllers/user.controller';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/reset-password', resetPasswordController);

export default router;