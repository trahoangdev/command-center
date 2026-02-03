import { Router, Request, Response, NextFunction } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { sendSuccess } from '../middleware/error.middleware';
import prisma from '../config/database';

const router = Router();

router.get('/dashboard', authenticate, async (req: Request, res: Response) => {
  try {
    const [totalUsers, totalContent, publishedContent, draftContent, archivedContent, totalMedia, userGrowth, contentByCategory] = await Promise.all([
      prisma.user.count(),
      prisma.content.count(),
      prisma.content.count({ where: { status: 'PUBLISHED' } }),
      prisma.content.count({ where: { status: 'DRAFT' } }),
      prisma.content.count({ where: { status: 'ARCHIVED' } }),
      prisma.media.count(),
      prisma.user.groupBy({ by: ['createdAt'], _count: true }).then((r) => r.map((g) => ({ date: g.createdAt.toISOString().split('T')[0], count: g._count }))),
      prisma.content.groupBy({ by: ['category'], _count: true }).then((r) => r.filter((g) => g.category).map((g) => ({ category: g.category, count: g._count }))),
    ]);

    sendSuccess(res, {
      stats: { totalUsers, totalContent, publishedContent, draftContent, archivedContent, totalMedia },
      userGrowth,
      contentByCategory,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/users', authenticate, async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;
    const where: any = {};
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(String(startDate));
      if (endDate) where.createdAt.lte = new Date(String(endDate));
    }

    const registrations = await prisma.user.findMany({
      where,
      select: { createdAt: true },
    });

    const grouped = registrations.reduce((acc: any, user) => {
      const date = user.createdAt.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    sendSuccess(res, {
      registrations: Object.entries(grouped).map(([date, count]) => ({ date, count })),
      activeUsers: await prisma.user.count({ where: { isActive: true } }),
    });
  } catch (error) {
    next(error);
  }
});

router.get('/content', authenticate, async (req: Request, res: Response) => {
  try {
    const contents = await prisma.content.findMany({
      select: { id: true, title: true, status: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });

    sendSuccess(res, { contents });
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
