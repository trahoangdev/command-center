import { Router, Request, Response, NextFunction } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { sendSuccess, sendError } from '../middleware/error.middleware';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, authorize('ADMIN'), async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 50, userId, action, startDate, endDate } = req.query;

    const where: any = {};
    if (userId) where.userId = Number(userId);
    if (action) where.action = String(action);
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(String(startDate));
      if (endDate) where.createdAt.lte = new Date(String(endDate));
    }

    const [logs, total] = await Promise.all([
      prisma.activityLog.findMany({
        where,
        include: { user: { select: { id: true, username: true, email: true } } },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      }),
      prisma.activityLog.count({ where }),
    ]);

    sendSuccess(res, {
      logs,
      pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
