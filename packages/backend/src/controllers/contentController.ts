import { Request, Response } from 'express';
import { contentService } from '../services/contentService';
import { validateContent } from '../validators/contentValidation';

export const contentController = {
  getAll: async (_req: Request, res: Response) => {
    const data = await contentService.getAll();
    res.json(data);
  },

  getById: async (req: Request, res: Response) => {
    const item = await contentService.getById(req.params.id);
    item ? res.json(item) : res.status(404).json({ error: 'Not found' });
  },

  create: async (req: Request, res: Response) => {
    const { valid, errors } = validateContent(req.body);
    if (!valid) return res.status(400).json({ errors });

    try {
      const created = await contentService.create(req.body);
      res.status(201).json(created);
    } catch (error) {
      console.error('Error creating content:', error);
      res.status(500).json({ error: 'Failed to create content' });
    }
  },
  update: async (req: Request, res: Response) => {
    const { valid, errors } = validateContent(req.body);
    if (!valid) return res.status(400).json({ errors });

    const updated = await contentService.update(req.params.id, req.body);
    updated
      ? res.json(updated)
      : res.status(404).json({ error: 'Not found' });
  },

  delete: async (req: Request, res: Response) => {
    const success = await contentService.delete(req.params.id);
    success
      ? res.status(204).send()
      : res.status(404).json({ error: 'Not found' });
  }
};
