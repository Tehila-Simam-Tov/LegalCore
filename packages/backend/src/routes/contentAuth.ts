import { Router, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { authenticateJWT, authorizeRoles, AuthRequest } from '../middlewares/auth';
import Joi from 'joi';

const router = Router();

const contentSchema = Joi.object({
  title: Joi.string().min(3).max(255).required(),
  description: Joi.string().min(3).required(),
  category: Joi.string().required(),
  type: Joi.string().required(),
  status: Joi.string().required(),
  authorId: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
  metadata: Joi.object().required(),
});

// יצירת תוכן חדש - רק Admin
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('Admin'),
  async (req: AuthRequest, res: Response) => {
    const { error } = contentSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, error: error.details[0].message });
    const { data, error: dbError } = await supabase.from('content_items').insert([req.body]).select();
    if (dbError) return res.status(500).json({ success: false, error: dbError.message });
    res.status(201).json({ success: true, data: data?.[0] });
  }
);

// עדכון תוכן קיים - רק Admin
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('Admin'),
  async (req: AuthRequest, res: Response) => {
    const { error } = contentSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, error: error.details[0].message });
    const { data, error: dbError } = await supabase
      .from('content_items')
      .update(req.body)
      .eq('id', req.params.id)
      .select();
    if (dbError) return res.status(500).json({ success: false, error: dbError.message });
    if (!data || data.length === 0) return res.status(404).json({ success: false, error: 'Content not found' });
    res.json({ success: true, data: data[0] });
  }
);

// מחיקת תוכן - רק Admin
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('Admin'),
  async (req: AuthRequest, res: Response) => {
    const { error: dbError } = await supabase.from('content_items').delete().eq('id', req.params.id);
    if (dbError) return res.status(500).json({ success: false, error: dbError.message });
    res.json({ success: true, message: 'Content deleted successfully' });
  }
);

// קבלת כל התכנים - פתוח לכולם (כולל User)
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('content_items').select('*');
  if (error) return res.status(500).json({ success: false, error: error.message });
  res.json({ success: true, data });
});

// קבלת תוכן בודד לפי מזהה - פתוח לכולם (כולל User)
router.get('/:id', async (req, res) => {
  const { data, error } = await supabase.from('content_items').select('*').eq('id', req.params.id).single();
  if (error) return res.status(404).json({ success: false, error: error.message });
  res.json({ success: true, data });
});

export default router;