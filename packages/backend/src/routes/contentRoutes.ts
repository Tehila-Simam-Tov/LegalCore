import express from 'express';
import { saveContent } from '../controllers/UserController';
import { authenticateJWT } from '../middlewares/auth';
const router = express.Router();

// הגדרת המסלול לשמירת תוכן עם Middleware לאימות
router.post('/', authenticateJWT, saveContent);

export default router;


