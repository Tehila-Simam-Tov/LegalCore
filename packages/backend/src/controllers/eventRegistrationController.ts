import { eventRegistrationService } from "../services/eventRegistrationService"
import { Request, Response } from 'express';
import { EventRegistration } from '@base-project/shared/src/models/EventRegistration';
import { update } from "./profileController";

export const eventRegistrationController = {
    getAll: async (req: Request, res: Response) => {
        try {
            const data = await eventRegistrationService.getAll();
            res.json(data);
        } catch (error) {
            console.error('Error in eventRegistrationController.getAll:', error);
            res.status(500).json({ message: "Internal server error" });
        }
    },
    add: async (req: Request, res: Response) => {
        try {
            const registration: EventRegistration = req.body;
            if (!registration || !registration.eventId || !registration.userId) {
                return res.status(400).json({ message: "Invalid registration data" });
            }
            const data = await eventRegistrationService.add(registration);
            res.status(200).json(data);
        } catch (error) {
            console.error('Error in eventRegistrationController.add:', error);
            res.status(500).json({ message: "Internal server error" });
        }
    },
    delete: async (req: Request, res: Response) => {
        const success = await eventRegistrationService.delete(req.params.id);
        success
            ? res.status(204).send(true)
            : res.status(404).json({ message: "Registration not found" });
    },
    update: async (req: Request, res: Response) => {
        try {
            const data = await eventRegistrationService.update(req.params.id, req.body);
            res.json(data);
        } catch (error) {
            console.error('Error in eventRegistrationController.update:', error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}