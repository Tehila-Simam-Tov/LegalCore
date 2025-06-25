import { Request, Response } from 'express';
import * as profileService from '../services/profileService';
import { UserProfile } from '@base-project/shared/src/models/Profile';

// עדכון פרופיל – מזהה לבד אם יש טוקן או לא
export const update = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id || req.body.user_id;
    if (!userId) {
      return res.status(400).json({ success: false, message: "Missing userId" });
    }

    
    const updateData: Partial<UserProfile> = req.body;
    const accessToken = req.headers.authorization?.split(' ')[1];

    if (accessToken) {
      // אם יש טוקן – נעדכן עם טוקן
      await profileService.updateProfileUser(userId, updateData, accessToken);
    } else {
      // אחרת – נעדכן דרך backend עם service role key
      await profileService.updateProfileAdmin(userId, updateData);
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
};

// מחיקת פרופיל – גם עם טוקן או מפתח
export const remove = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    if (!userId) {
      return res.status(400).json({ success: false, message: "Missing userId" });
    }

    const accessToken = req.headers.authorization?.split(' ')[1];

    if (accessToken) {
      await profileService.deleteProfileUser(userId, accessToken);
    } else {
      await profileService.deleteProfileAdmin(userId);
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Failed to delete profile' });
  }
};

// שליפת פרופיל (מאובטח עם טוקן בלבד)
export const getProfileById = async (req: Request, res: Response) => {
  try {
    const userId = req.params.user_id;
    const accessToken = req.headers.authorization?.split(' ')[1];

    if (!userId || !accessToken) {
      return res.status(400).json({ success: false, message: "Missing userId or access token" });
    }

    const profile = await profileService.getProfileByIdService(userId, accessToken);

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error('Error in controller:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
