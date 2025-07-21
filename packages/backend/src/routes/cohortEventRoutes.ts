import { Router, Router as ExpressRouter } from "express";
import { cohortEventController } from "../controllers/cohortEventController";

const cohortEventRoute: ExpressRouter = Router();
cohortEventRoute.get("/get", cohortEventController.getAll);
cohortEventRoute.post("/add", cohortEventController.add);
cohortEventRoute.delete("/delete/:id", cohortEventController.delete);
cohortEventRoute.put("/update/:id", cohortEventController.update);
cohortEventRoute.get("/get/:id", cohortEventController.getById);

export default cohortEventRoute;