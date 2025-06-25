
import express from 'express';
import * as profileController from '../controllers/profileController';

const router = express.Router();

// router.post('/', profileController.create);
router.put('/:id', profileController.update);
router.delete('/:id', profileController.remove);
router.get('/:id', profileController.getProfileById);

export default router;
