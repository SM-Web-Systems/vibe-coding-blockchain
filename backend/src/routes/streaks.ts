import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

function toDateStr(d: Date) { return d.toISOString().slice(0, 10); }

// GET /streaks — current streak for user
router.get('/', requireAuth, async (req: AuthRequest, res: Response) => {
  const streak = await prisma.streak.findUnique({ where: { userId: req.userId! } });
  if (!streak) return res.json({ currentCount: 0, longestCount: 0 });

  // Expire streak if last activity was more than 1 day ago
  const today = toDateStr(new Date());
  const yesterday = toDateStr(new Date(Date.now() - 86400000));
  const last = streak.lastActivity ? toDateStr(streak.lastActivity) : null;
  const active = last === today || last === yesterday;

  res.json({
    currentCount: active ? streak.currentCount : 0,
    longestCount: streak.longestCount,
    lastActivity: streak.lastActivity
  });
});

// POST /streaks/record — record today's activity
router.post('/record', requireAuth, async (req: AuthRequest, res: Response) => {
  const today = toDateStr(new Date());
  const yesterday = toDateStr(new Date(Date.now() - 86400000));

  const existing = await prisma.streak.findUnique({ where: { userId: req.userId! } });

  if (!existing) {
    const streak = await prisma.streak.create({
      data: { userId: req.userId!, currentCount: 1, longestCount: 1, lastActivity: new Date() }
    });
    return res.json(streak);
  }

  const last = existing.lastActivity ? toDateStr(existing.lastActivity) : null;
  if (last === today) {
    // Already recorded today
    return res.json({ currentCount: existing.currentCount, longestCount: existing.longestCount });
  }

  let newCount: number;
  if (last === yesterday) {
    newCount = existing.currentCount + 1;
  } else {
    newCount = 1; // streak broken
  }

  const streak = await prisma.streak.update({
    where: { userId: req.userId! },
    data: {
      currentCount: newCount,
      longestCount: Math.max(newCount, existing.longestCount),
      lastActivity: new Date()
    }
  });
  res.json({ currentCount: streak.currentCount, longestCount: streak.longestCount });
});

export { router as streaksRouter };
