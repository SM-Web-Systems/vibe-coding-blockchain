import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// POST /quiz/:moduleId/attempt — record a quiz attempt
router.post('/:moduleId/attempt', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const { score, total, wrongKeys } = req.body;
  if (typeof score !== 'number' || typeof total !== 'number') {
    return res.status(400).json({ error: 'score and total are required numbers' });
  }
  const attempt = await prisma.quizAttempt.create({
    data: {
      userId: req.userId!,
      moduleId,
      score,
      total,
      wrongKeys: Array.isArray(wrongKeys) ? wrongKeys.map(String) : []
    }
  });

  // Update progress record
  await prisma.progress.upsert({
    where: { userId_moduleId_tabKey: { userId: req.userId!, moduleId, tabKey: 'quiz' } },
    create: { userId: req.userId!, moduleId, tabKey: 'quiz', completed: score >= 80, score },
    update: { completed: score >= 80, score }
  });

  res.status(201).json(attempt);
});

// GET /quiz/:moduleId/attempts — history for this module
router.get('/:moduleId/attempts', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const attempts = await prisma.quizAttempt.findMany({
    where: { userId: req.userId!, moduleId },
    orderBy: { attemptedAt: 'desc' },
    take: 10
  });
  res.json(attempts);
});

// GET /quiz/weak-areas — modules where score < 80 on last attempt
router.get('/weak-areas', requireAuth, async (req: AuthRequest, res: Response) => {
  // Get latest attempt per module
  const attempts = await prisma.quizAttempt.findMany({
    where: { userId: req.userId! },
    orderBy: { attemptedAt: 'desc' }
  });
  const latest = new Map<number, typeof attempts[0]>();
  for (const a of attempts) {
    if (!latest.has(a.moduleId)) latest.set(a.moduleId, a);
  }
  const weak = [...latest.values()].filter(a => a.score < 80);
  res.json(weak);
});

export { router as quizRouter };
