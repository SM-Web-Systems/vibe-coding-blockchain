import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { verifyAccount, verifyTransaction, verifyContractId, verifyUrl } from '../services/stellar';

const router = Router();
const prisma = new PrismaClient();

type ChallengeType = 'account' | 'tx' | 'contract' | 'url';

const CHALLENGE_TYPES: Record<number, ChallengeType> = {
  8:  'account',
  9:  'tx',
  10: 'account',
  11: 'tx',
  12: 'contract',
  13: 'account',
  14: 'tx',
  15: 'url'
};

// POST /challenges/:moduleId/verify
router.post('/:moduleId/verify', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });

  const type = CHALLENGE_TYPES[moduleId];
  if (!type) return res.status(400).json({ error: 'No challenge for this module' });

  const { input } = req.body;
  if (!input || typeof input !== 'string') return res.status(400).json({ error: 'input required' });

  let result: { ok: boolean; msg: string };
  switch (type) {
    case 'account':  result = await verifyAccount(input.trim()); break;
    case 'tx':       result = await verifyTransaction(input.trim()); break;
    case 'contract': result = verifyContractId(input.trim()); break;
    case 'url':      result = verifyUrl(input.trim()); break;
  }

  if (result.ok) {
    await prisma.challengeResult.upsert({
      where: { userId_moduleId: { userId: req.userId!, moduleId } },
      create: { userId: req.userId!, moduleId, inputValue: input.trim(), verified: true, message: result.msg },
      update: { inputValue: input.trim(), verified: true, message: result.msg, completedAt: new Date() }
    });
    await prisma.progress.upsert({
      where: { userId_moduleId_tabKey: { userId: req.userId!, moduleId, tabKey: 'challenge' } },
      create: { userId: req.userId!, moduleId, tabKey: 'challenge', completed: true },
      update: { completed: true }
    });
  }

  res.json(result);
});

// GET /challenges/:moduleId — get existing result if any
router.get('/:moduleId', requireAuth, async (req: AuthRequest, res: Response) => {
  const moduleId = parseInt(req.params.moduleId);
  if (isNaN(moduleId)) return res.status(400).json({ error: 'Invalid moduleId' });
  const result = await prisma.challengeResult.findUnique({
    where: { userId_moduleId: { userId: req.userId!, moduleId } }
  });
  res.json(result ?? null);
});

// GET /challenges — all completed challenges for user
router.get('/', requireAuth, async (req: AuthRequest, res: Response) => {
  const results = await prisma.challengeResult.findMany({
    where: { userId: req.userId!, verified: true }
  });
  res.json(results);
});

export { router as challengesRouter };
