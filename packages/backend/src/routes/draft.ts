import { Router } from "express";// Import the express Router
import * as draftController from "../controllers/draftController";

const router = Router();

router.put("/:id", draftController.saveDraft);

export default router;