import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validation.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { sendSuccess, sendError } from '../middleware/error.middleware';
import { generateTokens, hashPassword, comparePassword } from '../utils/jwt.util';
import prisma from '../config/database';
import logger from '../utils/logger.util';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']).optional(),
});

router.post('/login', validate(loginSchema), async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      return sendError(res, 'INVALID_CREDENTIALS', 'Invalid email or password', 401);
    }

    const isValidPassword = await comparePassword(password, user.password);

    if (!isValidPassword) {
      return sendError(res, 'INVALID_CREDENTIALS', 'Invalid email or password', 401);
    }

    const { password: _, ...userWithoutPassword } = user;
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    logger.info(`User logged in: ${user.email}`);

    sendSuccess(res, { ...tokens, user: userWithoutPassword }, 'Login successful');
  } catch (error) {
    next(error);
  }
});

router.post('/register', validate(registerSchema), async (req: Request, res: Response) => {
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
      data: {
        username,
        email,
        password: hashedPassword,
        role: role || 'VIEWER',
      },
    });

    const { password: _, ...userWithoutPassword } = user;

    logger.info(`New user registered: ${user.email}`);

    sendCreated(res, userWithoutPassword, 'User created successfully');
  } catch (error) {
    next(error);
  }
});

router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return sendError(res, 'TOKEN_REQUIRED', 'Refresh token required', 400);
    }

    const decoded = verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET!) as {
      userId: number;
    };

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user || !user.isActive) {
      return sendError(res, 'INVALID_TOKEN', 'User not found or inactive', 401);
    }

    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    sendSuccess(res, tokens, 'Token refreshed');
  } catch (error) {
    return sendError(res, 'INVALID_TOKEN', 'Invalid refresh token', 401);
  }
});

router.get('/me', authenticate, async (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const user = await prisma.user.findUnique({
      where: { id: authReq.user.userId },
      select: { id: true, username: true, email: true, role: true, createdAt: true },
    });

    if (!user) {
      return sendError(res, 'NOT_FOUND', 'User not found', 404);
    }

    sendSuccess(res, user);
  } catch (error) {
    next(error);
  }
});

router.post('/logout', authenticate, (req: Request, res: Response) => {
  sendSuccess(res, null, 'Logged out successfully');
});

function next(error: unknown) {
  throw error;
}

export default router;
