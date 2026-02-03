import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validation.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { sendSuccess, sendError } from '../middleware/error.middleware';
import prisma from '../config/database';

const router = Router();

const settingsSchema = z.object({
  siteName: z.string().optional(),
  siteLogo: z.string().optional(),
  contactEmail: z.string().email().optional(),
  timezone: z.string().optional(),
  maintenanceMode: z.boolean().optional(),
});

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const settings = await prisma.setting.findMany();
    const settingsMap = settings.reduce((acc: any, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});

    sendSuccess(res, settingsMap);
  } catch (error) {
    next(error);
  }
});

router.put('/', authenticate, authorize('ADMIN'), validate(settingsSchema), async (req: Request, res: Response) => {
  try {
    for (const [key, value] of Object.entries(req.body)) {
      await prisma.setting.upsert({
        where: { key },
        update: { value: JSON.parse(JSON.stringify(value)) },
        create: { key, value: JSON.parse(JSON.stringify(value)) },
      });
    }

    sendSuccess(res, null, 'Settings updated successfully');
  } catch (error) {
    next(error);
  }
});

function next(error: unknown) {
  throw error;
}

export default router;
