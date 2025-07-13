
import { Router } from 'express';
import { register, login, resetPasswordController,listUsers } from '../controllers/user.controller';
import {authMiddleware} from '../middlewares/auth.middleware'

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/reset-password', resetPasswordController);
router.get('/',authMiddleware, listUsers);

export default router;