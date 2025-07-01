import express from 'express';
import { contentController } from '../controllers/contentController';

const router = express.Router();

router.get('/', contentController.getAll);
router.get('/:id', contentController.getById);
router.post('/', contentController.create);
router.put('/:id', contentController.update);
router.delete('/:id', contentController.delete);
//router.get('/category/:categoryId', contentController.getByCategoryId);
// router.get('/category/name/:categoryName', contentController.getByCategoryName);
router.post('/category/names', contentController.getByCategoryName);
export default router;
