import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { sendSuccess, sendError, sendCreated } from '../middleware/error.middleware';
import prisma from '../config/database';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = process.env.UPLOAD_DIR || './uploads';
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Invalid file type'));
};

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760') },
  fileFilter,
});

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 20, contentId, type } = req.query;
    const where: any = {};
    if (contentId) where.contentId = Number(contentId);
    if (type) where.mimeType = { contains: String(type) };

    const [media, total] = await Promise.all([
      prisma.media.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
      }),
      prisma.media.count({ where }),
    ]);

    sendSuccess(res, { media, pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) } });
  } catch (error) {
    next(error);
  }
});

router.post('/upload', authenticate, authorize('ADMIN', 'EDITOR'), upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) return sendError(res, 'NO_FILE', 'No file uploaded', 400);

    const { contentId } = req.body;
    const fileUrl = `${process.env.API_URL || 'http://localhost:3001'}/uploads/${req.file.filename}`;

    const media = await prisma.media.create({
      data: {
        filename: req.file.originalname,
        url: fileUrl,
        mimeType: req.file.mimetype,
        fileSize: req.file.size,
        contentId: contentId ? Number(contentId) : null,
      },
    });

    sendCreated(res, media, 'File uploaded successfully');
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticate, authorize('ADMIN', 'EDITOR'), async (req: Request, res: Response) => {
  try {
    const media = await prisma.media.findUnique({ where: { id: Number(req.params.id) } });
    if (!media) return sendError(res, 'NOT_FOUND', 'Media not found', 404);

    const filename = media.url.split('/').pop();
    const filePath = path.join(process.env.UPLOAD_DIR || './uploads', filename || '');
    if (filename && fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await prisma.media.delete({ where: { id: Number(req.params.id) } });
    sendSuccess(res, null, 'Media deleted successfully');
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
