import { Request, Response } from "express";
import * as draftService from "../services/draftService";

export const saveDraft = async (req: Request, res: Response) => {
    
    const { content, lastUpdated, override } = req.body;
    const draftId = Number(req.params.id);

    //Sends the current draft details to the service function that checks for a conflict. 
    try {
        const result = await draftService.saveDraftWithConflict(
            draftId,
            content,
            lastUpdated,
            override);
        if (result && result.conflict) {
            return res.status(409).json({ serverDraft: result.serverDraft });
        }

        res.json({ success: true, lastUpdated: result.lastUpdated });

    } catch (error) {
        res.status(500).json({ error: "Failed to save draft" });
    }
};