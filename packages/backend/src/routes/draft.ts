import { Router } from "express";
import * as draftController from "../controllers/draftController";

const router = Router();

router.put("/:id", draftController.saveDraft);

export default router;