import { Router } from "express";
import { eventRegistrationController } from "../controllers/eventRegistrationController";

const eventRegistrationRouter = Router();
eventRegistrationRouter.get("/get", eventRegistrationController.getAll);
eventRegistrationRouter.post("/add", eventRegistrationController.add);
eventRegistrationRouter.delete("/delete/:id", eventRegistrationController.delete);
eventRegistrationRouter.put("/update/:id", eventRegistrationController.update);

export default eventRegistrationRouter;