# Technical Specifications

**Document:** Technical Specifications  
**Project:** CommandCenter  
**Version:** 1.0  
**Date:** February 2025

---

## 1. Architecture Overview

### 1.1 System Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React.js / Next.js Frontend            │   │
│  │    (CommandCenter SPA + Admin Pages)               │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       API Gateway                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Node.js / Express.js API               │   │
│  │    (RESTful API + JWT Auth + Rate Limiting)        │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
┌─────────────────────┐         ┌─────────────────────┐
│   Application       │         │   Cache Layer       │
│   Server            │         │   (Redis)           │
│   (Node.js)         │         │                     │
│                     │         │                     │
│  - Routes           │         │  - Session store    │
│  - Controllers      │         │  - API cache        │
│  - Services         │         │  - Rate limit       │
│  - Middlewares      │         │    counters         │
└─────────────────────┘         └─────────────────────┘
            │
            ▼
┌─────────────────────┐         ┌─────────────────────┐
│   Database         │         │   File Storage      │
│   (PostgreSQL)     │         │   (S3/Local)        │
│                     │         │                     │
│  - Users            │         │  - Images           │
│  - Content          │         │  - Documents        │
│  - Logs             │         │  - Media files      │
│  - Settings         │         │                     │
└─────────────────────┘         └─────────────────────┘
```

### 1.2 Technology Stack

#### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Library |
| Next.js | 14.x | React Framework |
| TypeScript | 5.x | Type Safety |
| Tailwind CSS | 3.x | Styling |
| React Query | 5.x | Data Fetching |
| React Hook Form | 7.x | Form Management |
| Recharts | 2.x | Charts & Graphs |
| Lucide React | 0.x | Icons |
| Axios | 1.x | HTTP Client |

#### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20.x | Runtime Environment |
| Express.js | 4.x | Web Framework |
| TypeScript | 5.x | Type Safety |
| Prisma | 5.x | ORM |
| PostgreSQL | 15.x | Database |
| Redis | 7.x | Caching |
| JWT | 9.x | Authentication |
| bcrypt | 5.x | Password Hashing |
| Zod | 3.x | Validation |
| Helmet | 7.x | Security Headers |
| rate-limiter-flexible | 4.x | Rate Limiting |

#### DevOps
| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Nginx | Reverse Proxy |
| GitHub Actions | CI/CD |
| PM2 | Process Manager |

---

## 2. Project Structure

```
command-center/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── docs/
│   ├── PRD.md
│   ├── technical-specs.md
│   ├── database-schema.md
│   ├── api-docs.md
│   └── ui-design.md
├── frontend/
│   ├── .next/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── users/
│   │   │   │   ├── content/
│   │   │   │   ├── analytics/
│   │   │   │   └── settings/
│   │   │   ├── api/
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── charts/
│   │   │   └── tables/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   ├── utils.ts
│   │   │   └── constants.ts
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.local
│   ├── .eslintrc.json
│   ├── next.config.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
├── docker/
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   └── docker-compose.yml
├── .gitignore
├── README.md
└── package.json
```

---

## 3. Backend Implementation Details

### 3.1 Directory Structure

```
backend/src/
├── config/
│   ├── database.ts      # Database configuration
│   ├── redis.ts         # Redis configuration
│   └── env.ts           # Environment variables
│
├── controllers/
│   ├── auth.controller.ts
│   ├── user.controller.ts
│   ├── content.controller.ts
│   ├── analytics.controller.ts
│   └── settings.controller.ts
│
├── middleware/
│   ├── auth.middleware.ts      # JWT verification
│   ├── role.middleware.ts      # RBAC enforcement
│   ├── error.middleware.ts     # Global error handler
│   ├── validation.middleware.ts
│   └── rate-limit.middleware.ts
│
├── models/
│   ├── user.model.ts
│   ├── content.model.ts
│   ├── activity-log.model.ts
│   └── setting.model.ts
│
├── routes/
│   ├── auth.routes.ts
│   ├── user.routes.ts
│   ├── content.routes.ts
│   ├── analytics.routes.ts
│   └── settings.routes.ts
│
├── services/
│   ├── auth.service.ts
│   ├── user.service.ts
│   ├── content.service.ts
│   ├── email.service.ts
│   └── analytics.service.ts
│
├── utils/
│   ├── jwt.util.ts
│   ├── password.util.ts
│   └── validation.util.ts
│
├── app.ts
└── server.ts
```

### 3.2 Authentication Flow

```typescript
// JWT Token Generation
import jwt from 'jsonwebtoken';

const generateTokens = (user: User) => {
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};
```

### 3.3 Middleware Examples

```typescript
// Auth Middleware
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Role Middleware
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    next();
  };
};
```

### 3.4 Error Handling

```typescript
// Global Error Handler
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: err.message }
    });
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Invalid token' }
    });
  }

  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' }
  });
};
```

---

## 4. Frontend Implementation Details

### 4.1 App Router Structure

```
src/app/
├── (auth)/
│   ├── layout.tsx          # Auth layout (no sidebar)
│   ├── login/
│   │   └── page.tsx        # Login page
│   └── register/
│       └── page.tsx        # Register page (admin only)
│
├── (dashboard)/
│   ├── layout.tsx          # Dashboard layout (sidebar + header)
│   ├── page.tsx            # Dashboard overview
│   ├── users/
│   │   ├── page.tsx        # User list
│   │   ├── create/
│   │   │   └── page.tsx    # Create user
│   │   └── [id]/
│   │       └── page.tsx    # Edit user
│   ├── content/
│   │   ├── page.tsx        # Content list
│   │   ├── create/
│   │   │   └── page.tsx    # Create content
│   │   └── [id]/
│   │       └── page.tsx    # Edit content
│   ├── analytics/
│   │   └── page.tsx        # Analytics dashboard
│   └── settings/
│       └── page.tsx        # System settings
│
├── api/
│   └── [...route]/
│       └── route.ts        # API route handler
│
├── globals.css
├── layout.tsx              # Root layout
└── page.tsx                # Home redirect
```

### 4.2 API Client Setup

```typescript
// lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post('/api/auth/refresh', { refreshToken });
        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 4.3 Authentication Context

```typescript
// context/AuthContext.tsx
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '@/lib/api';

interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          const response = await api.get('/auth/me');
          setUser(response.data.data);
        } catch {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { accessToken, refreshToken, user } = response.data.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

---

## 5. Database Design

### 5.1 Prisma Schema

```prisma
// backend/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  ADMIN
  EDITOR
  VIEWER
}

enum ContentStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model User {
  id            Int      @id @default(autoincrement())
  username      String   @unique
  email         String   @unique
  password      String
  role          Role     @default(VIEWER)
  isActive      Boolean  @default(true)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  contents      Content[]
  activityLogs  ActivityLog[]

  @@map("users")
}

model Content {
  id          Int          @id @default(autoincrement())
  title       String
  body        String
  status      ContentStatus @default(DRAFT)
  category    String?
  tags        String[]
  authorId    Int
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  author      User         @relation(fields: [authorId], references: [id])
  media       Media[]

  @@map("contents")
}

model Media {
  id          Int      @id @default(autoincrement())
  filename    String
  url         String
  type        String
  size        Int
  contentId   Int?
  createdAt   DateTime @default(now())

  content     Content?  @relation(fields: [contentId], references: [id])

  @@map("media")
}

model ActivityLog {
  id          Int      @id @default(autoincrement())
  userId      Int
  action      String
  details     Json?
  ipAddress   String?
  userAgent   String?
  createdAt   DateTime @default(now())

  user        User     @relation(fields: [userId], references: [id])

  @@index([userId])
  @@index([action])
  @@index([createdAt])
  @@map("activity_logs")
}

model Setting {
  id          Int      @id @default(autoincrement())
  key         String   @unique
  value       Json
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("settings")
}
```

---

## 6. Security Implementation

### 6.1 Security Headers (Helmet)

```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));
```

### 6.2 Rate Limiting

```typescript
import { RateLimiterMemory } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterMemory({
  points: 100, // Number of requests
  duration: 60, // Per 60 seconds
});

app.use((req, res, next) => {
  rateLimiter.consume(req.ip)
    .then(() => next())
    .catch(() => res.status(429).json({ error: 'Too many requests' }));
});
```

### 6.3 Input Validation (Zod)

```typescript
import { z } from 'zod';

const userSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']),
});

const validate = (schema: z.ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({ error: 'Validation failed', details: error });
  }
};

app.post('/users', validate(userSchema), createUser);
```

---

## 7. Performance Optimization

### 7.1 Backend Caching

```typescript
import Redis from 'ioredis';
import crypto from 'crypto';

const redis = new Redis(process.env.REDIS_URL!);

const cache = (duration: number) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `cache:${req.originalUrl}`;

    try {
      const cached = await redis.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }

      res.originalJson = res.json;
      res.json = (body: any) => {
        redis.setex(key, duration, JSON.stringify(body));
        res.originalJson(body);
      };

      next();
    } catch (error) {
      next();
    }
  };
};

// Usage: cache(300) // 5 minutes
```

### 7.2 Database Indexing

```sql
-- Users table indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Contents table indexes
CREATE INDEX idx_contents_author ON contents(author_id);
CREATE INDEX idx_contents_status ON contents(status);
CREATE INDEX idx_contents_created ON contents(created_at DESC);

-- Activity logs indexes
CREATE INDEX idx_logs_user_action ON activity_logs(user_id, action);
CREATE INDEX idx_logs_created ON activity_logs(created_at DESC);
```

---

## 8. API Documentation

Xem chi tiết tại: [API Documentation](api-docs.md)

---

## 9. Deployment

### 9.1 Docker Configuration

```yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:3001/api
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/admin_dashboard
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis

  db:
    image: postgres:15
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
      - POSTGRES_DB=admin_dashboard
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

---

## 10. Monitoring & Logging

### 10.1 Winston Logger

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

export default logger;
```

---

## 11. Testing

### 11.1 Jest Configuration

```typescript
// jest.config.js
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/*.test.ts'],
  collectCoverageFrom: ['src/**/*.ts'],
  coverageDirectory: 'coverage',
  verbose: true,
};
```

### 11.2 Example Test

```typescript
// auth.service.test.ts
import { AuthService } from './auth.service';

describe('AuthService', () => {
  describe('login', () => {
    it('should return tokens for valid credentials', async () => {
      const result = await AuthService.login('admin@example.com', 'password123');
      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
    });

    it('should throw error for invalid credentials', async () => {
      await expect(
        AuthService.login('invalid@example.com', 'wrongpassword')
      ).rejects.toThrow('Invalid credentials');
    });
  });
});
```

---

**Document Owner:** Technical Lead  
**Last Updated:** February 2025
