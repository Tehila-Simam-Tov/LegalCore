import { Request, Response } from 'express';
import * as contentService from '../services/contentService';
import { ContentItem } from '@base-project/shared/src/models/Content';
import * as databaseService from '../services/database';

// get all content
export const getAllContent = async (req: Request, res: Response) => {
  try {
    const contents = await contentService.getAllContent();
    res.status(200).json({ success: true, data: contents });
  } catch (error) {
    console.error('Error in getAllContent:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error instanceof Error ? error.message : String(error)
    });
  }
};

// קבלת תוכן לפי מזהה
export const getContentById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const content = await contentService.getContentById(id);

    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    return res.status(200).json({ success: true, data: content });
  } catch (error) {
    console.error('Error in getContentById:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// // יצירת תוכן חדש (למנהל)
// export const createContent = async (req: Request, res: Response) => {
//   try {
//     const created = await contentService.createContent(req.body);
//     return res.status(201).json({ success: true, data: created });
//   } catch (error) {
//     console.error('Error in createContent:', error);
//     return res.status(500).json({ success: false, message: 'Failed to create content' });
//   }
// };
// יצירת תוכן חדש (למנהל)
export const createContent = async (req: Request, res: Response) => {
  try {
    const created = await contentService.createContent(req.body);
    return res.status(201).json({ success: true, data: created });
  } catch (error: any) {
    console.error('❌ Error in createContent:', error);

    // אם זו שגיאה של Supabase – נשלוף ממנה את הפרטים
    const message = error?.message || 'Unknown error';
    const details = error?.details || null;
    const hint = error?.hint || null;
    const code = error?.code || null;

    return res.status(500).json({
      success: false,
      message: 'Failed to create content',
      error: {
        message,
        details,
        hint,
        code,
      },
    });
  }
};


// עדכון תוכן (למנהל)
export const updateContent = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const updated = await contentService.updateContent(id, req.body);

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error('Error in updateContent:', error);
    return res.status(500).json({ success: false, message: 'Failed to update content' });
  }
};

// מחיקת תוכן (למנהל)
export const deleteContent = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const deleted = await contentService.deleteContent(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error in deleteContent:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete content' });
  }
};