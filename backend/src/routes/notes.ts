import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// GET /notes/:moduleId
router.get('/:moduleId', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const note = await prisma.note.findUnique({
    where: { userId_moduleId: { userId: req.userId!, moduleId } }
  });
  res.json({ content: note?.content ?? '' });
});

// PUT /notes/:moduleId
router.put('/:moduleId', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const { content } = req.body;
  if (typeof content !== 'string') return res.status(400).json({ error: 'content must be a string' });
  const note = await prisma.note.upsert({
    where: { userId_moduleId: { userId: req.userId!, moduleId } },
    create: { userId: req.userId!, moduleId, content },
    update: { content }
  });
  res.json(note);
});

export { router as notesRouter };
