import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validation.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { sendSuccess, sendError, sendCreated } from '../middleware/error.middleware';
import prisma from '../config/database';
import logger from '../utils/logger.util';
import { AuthRequest } from '../middleware/auth.middleware';

const router = Router();

const createContentSchema = z.object({
  title: z.string().min(3).max(500),
  body: z.string().min(10),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  category: z.string().max(100).optional(),
  tags: z.array(z.string()).optional(),
});

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, status, category, author, search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (category) where.category = category;
    if (author) where.authorId = Number(author);
    if (search) where.title = { contains: String(search), mode: 'insensitive' };

    const [contents, total] = await Promise.all([
      prisma.content.findMany({
        where,
        include: {
          author: { select: { id: true, username: true } },
          _count: { select: { media: true } },
        },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { [String(sortBy)]: sortOrder },
      }),
      prisma.content.count({ where }),
    ]);

    sendSuccess(res, {
      contents,
      pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const content = await prisma.content.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        author: { select: { id: true, username: true, email: true } },
        media: true,
      },
    });

    if (!content) return sendError(res, 'NOT_FOUND', 'Content not found', 404);
    sendSuccess(res, content);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, validate(createContentSchema), async (req: AuthRequest, res: Response) => {
  try {
    const { tags, ...data } = req.body;
    const content = await prisma.content.create({
      data: { ...data, authorId: req.user!.userId, tags: tags || [] },
      include: { author: { select: { id: true, username: true } } },
    });

    logger.info(`Content created: ${content.id} by user ${req.user!.userId}`);
    sendCreated(res, content, 'Content created successfully');
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const contentId = Number(req.params.id);
    const { tags, ...updateData } = req.body;

    const existing = await prisma.content.findUnique({ where: { id: contentId } });
    if (!existing) return sendError(res, 'NOT_FOUND', 'Content not found', 404);

    if (existing.authorId !== req.user!.userId && req.user!.role !== 'ADMIN') {
      return sendError(res, 'FORBIDDEN', 'Cannot edit this content', 403);
    }

    const content = await prisma.content.update({
      where: { id: contentId },
      data: { ...updateData, tags },
      include: { author: { select: { id: true, username: true } } },
    });

    sendSuccess(res, content, 'Content updated successfully');
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const contentId = Number(req.params.id);
    const existing = await prisma.content.findUnique({ where: { id: contentId } });

    if (!existing) return sendError(res, 'NOT_FOUND', 'Content not found', 404);
    if (existing.authorId !== req.user!.userId && req.user!.role !== 'ADMIN') {
      return sendError(res, 'FORBIDDEN', 'Cannot delete this content', 403);
    }

    await prisma.content.delete({ where: { id: contentId } });
    sendSuccess(res, null, 'Content deleted successfully');
  } catch (error) {
    next(error);
  }
});

router.post('/:id/publish', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const content = await prisma.content.update({
      where: { id: Number(req.params.id) },
      data: { status: 'PUBLISHED' },
    });
    sendSuccess(res, { id: content.id, status: content.status }, 'Content published');
  } catch (error) {
    next(error);
  }
});

router.post('/:id/archive', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const content = await prisma.content.update({
      where: { id: Number(req.params.id) },
      data: { status: 'ARCHIVED' },
    });
    sendSuccess(res, { id: content.id, status: content.status }, 'Content archived');
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
