import { Request, Response } from 'express';
import * as profileService from '../services/profileService';
import { UserProfile } from '@base-project/shared/src/models/Profile';

// ✅ עדכון פרופיל – מזהה לבד אם יש טוקן או לא
export const update = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id || req.body.user_id;
    if (!userId) {
      return res.status(400).json({ success: false, message: "Missing userId" });
    }

    const updateData: Partial<UserProfile> = req.body;
    const accessToken = req.headers.authorization?.split(' ')[1];

    if (accessToken) {
      await profileService.updateProfileUser(userId, updateData, accessToken);
    } else {
      await profileService.updateProfileAdmin(userId, updateData);
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error('❌ Error in update:', err);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
};

// ✅ מחיקת פרופיל – גם עם טוקן או עם מפתח שירות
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
    console.error('❌ Error in remove:', err);
    res.status(500).json({ success: false, error: 'Failed to delete profile' });
  }
};

// ✅ שליפת פרופיל לפי user_id – גם עם טוקן וגם Admin
export const getById = async (req: Request, res: Response) => {
  try {
    const userId = req.params.user_id || req.params.id;
    const accessToken = req.headers.authorization?.split(' ')[1];

    if (!userId) {
      return res.status(400).json({ success: false, message: "Missing userId" });
    }

    let profile: UserProfile | null = null;

    if (accessToken) {
      profile = await profileService.getProfileByIdService(userId, accessToken);
    } else {
      profile = await profileService.getProfileByIdAdmin(userId);
    }

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error('❌ Error in getById:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ✅ שליפת כל הפרופילים – ADMIN בלבד
export const getAll = async (_req: Request, res: Response) => {
  try {
    const profiles = await profileService.getAllProfilesAdmin();
    return res.status(200).json({ success: true, data: profiles });
  } catch (error) {
    console.error('❌ Error in getAll:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch profiles' });
  }
};


export const create = async (req: Request, res: Response) => {
  try {
    const profileData: Partial<UserProfile> = req.body;

    // if (!profileData?.user_id) {
    //   return res.status(400).json({ success: false, message: "Missing user_id" });
    // }

    const accessToken = req.headers.authorization?.split(' ')[1];

    if (accessToken) {
      await profileService.createProfileUser(profileData, accessToken);
    } else {
      await profileService.createProfileAdmin(profileData);
    }

    return res.status(201).json({ success: true });
  } catch (err) {
    console.error('❌ Error creating profile:', err);
    return res.status(500).json({ success: false, message: 'Failed to create profile' });
  }
};
