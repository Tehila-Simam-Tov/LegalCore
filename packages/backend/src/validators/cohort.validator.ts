// src/validators/cohortValidator.ts
import { Request, Response, NextFunction } from 'express';

export const cohortValidator = {
    validateCreateCohort: (req: Request, res: Response, next: NextFunction) => {
        const { name, startDate } = req.body;
        if (!name || !startDate) {
            return res.status(400).json({ error: 'Missing required fields: name, startDate' });
        }
        next();
    },

    validateUpdateCohort: (req: Request, res: Response, next: NextFunction) => {
        const { name, startDate } = req.body;
        if (!name && !startDate) {
            return res.status(400).json({ error: 'At least one field is required to update' });
        }
        next();
    }
};
