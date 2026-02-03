import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validation.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { sendSuccess, sendError, sendCreated, sendError as sendErrorMiddleware } from '../middleware/error.middleware';
import { hashPassword, comparePassword } from '../utils/jwt.util';
import prisma from '../config/database';
import logger from '../utils/logger.util';
import { AuthRequest } from '../middleware/auth.middleware';

const router = Router();

const createUserSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']).optional(),
});

const updateUserSchema = z.object({
  username: z.string().min(3).max(50).optional(),
  email: z.string().email().optional(),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']).optional(),
  isActive: z.boolean().optional(),
});

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, search, role, isActive } = req.query;

    const where: any = {};
    if (search) {
      where.OR = [
        { username: { contains: String(search), mode: 'insensitive' } },
        { email: { contains: String(search), mode: 'insensitive' } },
      ];
    }
    if (role) where.role = role;
    if (isActive !== undefined) where.isActive = isActive === 'true';

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    sendSuccess(res, {
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        contents: { select: { id: true }, take: 1 },
      },
    });

    if (!user) {
      return sendError(res, 'NOT_FOUND', 'User not found', 404);
    }

    sendSuccess(res, user);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorize('ADMIN'), validate(createUserSchema), async (req: Request, res: Response) => {
  try {
    const { username, email, password, role } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return sendError(res, 'USER_EXISTS', 'Username or email already exists', 409);
    }

    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: { username, email, password: hashedPassword, role: role || 'VIEWER' },
      select: { id: true, username: true, email: true, role: true, createdAt: true },
    });

    logger.info(`User created by admin: ${user.email}`);
    sendCreated(res, user, 'User created successfully');
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticate, authorize('ADMIN'), validate(updateUserSchema), async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.id);
    const { password, ...updateData } = req.body;

    const user = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: { id: true, username: true, email: true, role: true, isActive: true, updatedAt: true },
    });

    logger.info(`User updated: ${user.email}`);
    sendSuccess(res, user, 'User updated successfully');
  } catch (error) {
    if (error instanceof Error && 'P2025' in (error as any)) {
      return sendError(res, 'NOT_FOUND', 'User not found', 404);
    }
    next(error);
  }
});

router.delete('/:id', authenticate, authorize('ADMIN'), async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.id);

    await prisma.user.delete({ where: { id: userId } });
    logger.info(`User deleted: ${userId}`);
    sendSuccess(res, null, 'User deleted successfully');
  } catch (error) {
    if (error instanceof Error && 'P2025' in (error as any)) {
      return sendError(res, 'NOT_FOUND', 'User not found', 404);
    }
    next(error);
  }
});

router.put('/:id/password', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = Number(req.params.id);
    const { currentPassword, newPassword } = req.body;
    const authUser = req.user!;

    if (authUser.userId !== userId && authUser.role !== 'ADMIN') {
      return sendErrorMiddleware(res, 'FORBIDDEN', 'Cannot change other user password', 403);
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return sendError(res, 'NOT_FOUND', 'User not found', 404);

    const isValid = await comparePassword(currentPassword, user.password);
    if (!isValid) return sendError(res, 'INVALID_PASSWORD', 'Current password is incorrect', 400);

    const hashedPassword = await hashPassword(newPassword);
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    sendSuccess(res, null, 'Password updated successfully');
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
