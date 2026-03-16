import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// GET /progress — all progress for current user
router.get('/', requireAuth, async (req: AuthRequest, res: Response) => {
  const rows = await prisma.progress.findMany({ where: { userId: req.userId! } });
  res.json(rows);
});

// PUT /progress/:moduleId/:tabKey
router.put('/:moduleId/:tabKey', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  const { tabKey } = req.params;
  const { completed, score } = req.body;
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const row = await prisma.progress.upsert({
    where: { userId_moduleId_tabKey: { userId: req.userId!, moduleId, tabKey } },
    create: { userId: req.userId!, moduleId, tabKey, completed: !!completed, score },
    update: { completed: !!completed, score }
  });
  res.json(row);
});

export { router as progressRouter };
