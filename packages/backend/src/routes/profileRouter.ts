// import { Router, Response, NextFunction } from 'express';
// import { profileService } from '../services/profileService';
// // import { validateProfileInput } from '../middlewares/validate';
// import { authenticateToken, AuthenticatedRequest } from '../middlewares/middleware';

// const router: Router = Router();

// // בדיקת הרשאות - האם המשתמש מנסה לשנות/למחוק את הפרופיל שלו או שהוא אדמין
// const checkAuthorization = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
//   // const { id } = req.params;
// const id="1";
//   if (!req.user) {
//     return res.status(401).json({ success: false, error: 'Unauthorized' });
//   }

//   if (req.user.user_id !== id) {
//     return res.status(403).json({ success: false, error: 'Forbidden' });
//   }

//   next();
// };


// router.put('/:id', authenticateToken, checkAuthorization, async (req: AuthenticatedRequest, res) => {
//   try {
//     const { id } = req.params;
//     const updatedData = req.body;

//     // const validationError = validateProfileInput(updatedData);
//     // if (validationError) {
//     //   return res.status(400).json({ success: false, error: validationError });
//     // }

//     const updatedUser = await profileService.updateUser({ ...updatedData, id });
//     res.json({ success: true, data: updatedUser });
//   } catch (error) {
//     console.error('Error updating profile:', error);
//     res.status(500).json({ success: false, error: 'Failed to update profile' });
//   }
// });

// router.delete('/:id', authenticateToken, checkAuthorization, async (req: AuthenticatedRequest, res) => {
//   try {
//     const { id } = req.params;
//     const deleted = await profileService.deleteUser(id);
//     res.json({ success: true, data: deleted });
//   } catch (error) {
//     console.error('Error deleting profile:', error);
//     res.status(500).json({ success: false, error: 'Failed to delete profile' });
//   }
// });

// export default router;



import express from 'express';
import * as profileController from '../controllers/profileController';

const router = express.Router();

// router.post('/', profileController.create);
router.put('/:id', profileController.update);
router.delete('/:id', profileController.remove);
router.get('/:id', profileController.getProfileById);

export default router;
