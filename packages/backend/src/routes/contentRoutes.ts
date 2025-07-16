import express from 'express';
import { saveContent } from '../controllers/UserController';
import { authenticateJWT } from '../middlewares/auth';
import * as contentController from '../controllers/contentController';
import { downloadArticlePdf } from '../controllers/downloadArticlePdfController';

const router = express.Router();

// Define route for saving content with authentication middleware
router.post('/', authenticateJWT, saveContent);

// Get all content
// קבלת תוכן לפי שם קטגוריה
router.post('/category/names', contentController.getByCategoryName);
// הגדרת המסלול לשמירת תוכן עם Middleware לאימות
//router.post('/', authenticateJWT, saveContent);
// קבלת כל התכנים
router.get('/', contentController.getAllContent);

// Get content by ID
router.get('/:id', contentController.getContentById);

// Create new content (admin)
router.post('/', contentController.createContent);

// Update content by ID (admin)
router.put('/:id', contentController.updateContent);

// Delete content by ID (admin)
router.delete('/:id', contentController.deleteContent);


// הורדת PDF של מאמר לפי מזהה
router.get('/:id/pdf', downloadArticlePdf);



export default router;
