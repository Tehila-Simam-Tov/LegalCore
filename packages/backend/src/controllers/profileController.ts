import { Request, Response } from 'express';
import * as profileService from '../services/profileService';
import { UserProfile } from '@base-project/shared/src/models/Profile';

// // יצירת פרופיל
// export const create = async (req: Request, res: Response) => {
//   try {
//     console.log("controller > create");
//     const newProfile = await profileService.createProfile(req.body);
//     res.status(201).json({ success: true, data: newProfile });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: 'Failed to create profile' });
//   }
// };
export const getProfileById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const profile = await profileService.getProfileByIdService(id);

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error('Error in controller:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
// עדכון פרופיל
export const update = async (req: Request, res: Response) => {
  try {
    // const { id } = req.params;
    const id="c80080de-9d27-4e43-8f7e-ff7cf41587e3";
    console.log(id);
    await profileService.updateProfile("c80080de-9d27-4e43-8f7e-ff7cf41587e3", req.body);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
};

// מחיקת פרופיל
export const remove = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await profileService.deleteProfile("c80080de-9d27-4e43-8f7e-ff7cf41587e3");
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Failed to delete profile' });
  }
};
