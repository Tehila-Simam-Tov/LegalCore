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
  // getByCategoryId: async (req: Request, res: Response) => {
  //   const categoryId = req.params.categoryId;
  //   const items = await contentService.getByCategoryId(categoryId);
  //   items && items.length > 0
  //     ? res.json(items)
  //     : res.status(404).json({ error: 'Not found' });
  // },
  getByCategoryName: async (req: Request, res: Response) => {
    let categoryNames: string[] = [];
    if (Array.isArray(req.body.categoryNames)) {
      categoryNames = req.body.categoryNames;
    } else if (typeof req.body.categoryNames === 'string') {
      // תומך גם במחרוזת בודדת
      categoryNames = [req.body.categoryNames];
    } else {
      return res.status(400).json({ error: 'יש לספק categoryNames (מערך או מחרוזת)' });
    }
    try {
      const categories = await Promise.all(
        categoryNames.map((name) => contentService.getCategoryIdByName(name))
      );
      const itemsArr = await Promise.all(
        categories.map((catId) => contentService.getByCategoryId(catId))
      );
      const allItems = itemsArr.flat();
      res.json(allItems);
    } catch (err: unknown) {
      if (err instanceof Error) {
        res.status(404).json({ error: err.message });
      } else {
        res.status(500).json({ error: 'An unexpected error occurred' });
      }
    }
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
