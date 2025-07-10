// src/routes/cohortRoutes.ts
import { Router } from 'express';
import { cohortController } from '../controllers/cohort.controller';
import {authMiddleware} from '../middlewares/auth.middleware'

// import { isAdmin } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', authMiddleware, cohortController.listCohorts); // list active
router.post('/', authMiddleware, cohortController.createCohort); // admin only
router.get('/:id', cohortController.getCohortById); // details
router.put('/:id', authMiddleware, cohortController.updateCohort); // admin only
router.delete('/:id', authMiddleware, cohortController.archiveCohort); // admin only

export default router;
