import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

const rolePermissions: Record<string, string[]> = {
  admin: ['*'],
  editor: ['content:read', 'content:write', 'content:delete', 'analytics:read', 'media:read', 'media:write'],
  viewer: ['content:read', 'analytics:read', 'media:read'],
};

export const authorize = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
      });
      return;
    }

    const userRole = req.user.role.toLowerCase();
    
    if (!allowedRoles.includes(userRole)) {
      res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Insufficient permissions' },
      });
      return;
    }

    next();
  };
};

export const authorizeAction = (resource: string, action: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
      });
      return;
    }

    const userRole = req.user.role.toLowerCase();
    const permissions = rolePermissions[userRole] || [];

    const hasPermission =
      permissions.includes('*') ||
      permissions.includes(`${resource}:${action}`) ||
      (userRole === 'admin');

    if (!hasPermission) {
      res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: `Cannot ${action} ${resource}` },
      });
      return;
    }

    next();
  };
};
