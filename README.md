# CommandCenter - Hệ thống quản lý thông tin

Một hệ thống dashboard quản trị hoàn chỉnh được xây dựng bằng Next.js, Node.js và PostgreSQL.

## 🚀 Tính năng

- **Quản lý người dùng**: Tạo, chỉnh sửa, xóa và phân quyền người dùng
- **Quản lý nội dung**: CRUD bài viết/sản phẩm với trạng thái và phân loại
- **Dashboard Analytics**: Thống kê và biểu đồ trực quan
- **Activity Logs**: Ghi log toàn bộ hoạt động hệ thống
- **Quản lý media**: Upload và quản lý file đa phương tiện
- **Cài đặt hệ thống**: Cấu hình các thông số hệ thống

## 🛠️ Công nghệ

### Frontend
- React 18 + Next.js 14
- TypeScript
- Tailwind CSS
- React Query
- Recharts
- Lucide Icons

### Backend
- Node.js + Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis (caching)
- JWT Authentication

## 📁 Cấu trúc dự án

```
command-center/
├── docs/                    # Tài liệu dự án
│   ├── PRD.md              # Product Requirements Document
│   ├── technical-specs.md  # Đặc tả kỹ thuật
│   ├── database-schema.md  # Schema database
│   ├── api-docs.md         # Tài liệu API
│   └── ui-design.md        # Thiết kế UI/UX
│
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # App router
│   │   ├── components/    # React components
│   │   ├── lib/           # Utilities
│   │   └── hooks/         # Custom hooks
│   └── ...
│
├── backend/                # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   └── middleware/    # Express middleware
│   └── prisma/            # Database schema
│
└── docker/                 # Docker configuration
```

## 🚀 Bắt đầu

### Yêu cầu
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- pnpm (recommended)

### Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd command-center
```

2. Cài đặt dependencies:
```bash
# Frontend
cd frontend
pnpm install

# Backend
cd ../backend
pnpm install
```

3. Cấu hình environment:

```bash
# Backend
cp .env.example .env
# Chỉnh sửa .env với thông tin database và JWT secrets

# Frontend
cd ../frontend
cp .env.local.example .env.local
```

4. Khởi tạo database:
```bash
cd backend
pnpm prisma migrate dev
pnpm prisma db seed
```

5. Chạy development server:

```bash
# Terminal 1 - Backend
cd backend
pnpm dev

# Terminal 2 - Frontend
cd frontend
pnpm dev
```

6. Truy cập:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Đăng nhập mặc định

```
Email: admin@example.com
Password: admin123
```

## 📚 Tài liệu

- [PRD](docs/PRD.md) - Product Requirements Document
- [Technical Specs](docs/technical-specs.md) - Đặc tả kỹ thuật
- [Database Schema](docs/database-schema.md) - Schema database
- [API Documentation](docs/api-docs.md) - Tài liệu API
- [UI Design](docs/ui-design.md) - Thiết kế UI/UX

## 🧪 Testing

```bash
# Backend tests
cd backend
pnpm test

# Frontend tests
cd frontend
pnpm test
```

## 🐳 Docker Deployment

```bash
# Build và chạy tất cả services
docker-compose up -d

# Xem logs
docker-compose logs -f
```

## 📦 API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký (Admin)
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Users
- `GET /api/users` - Danh sách users
- `POST /api/users` - Tạo user mới
- `GET /api/users/:id` - Chi tiết user
- `PUT /api/users/:id` - Cập nhật user
- `DELETE /api/users/:id` - Xóa user

### Content
- `GET /api/content` - Danh sách nội dung
- `POST /api/content` - Tạo nội dung mới
- `GET /api/content/:id` - Chi tiết nội dung
- `PUT /api/content/:id` - Cập nhật nội dung
- `DELETE /api/content/:id` - Xóa nội dung

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/users` - User analytics
- `GET /api/analytics/content` - Content analytics

Xem chi tiết tại [API Documentation](docs/api-docs.md)

## 🔐 Bảo mật

- JWT Authentication với refresh token
- Role-based Access Control (RBAC)
- Password hashing với bcrypt
- Rate limiting (100 requests/minute)
- Input validation với Zod
- Security headers với Helmet
- SQL injection prevention
- XSS protection

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

MIT License - xem [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 📞 Liên hệ

Project Link: [https://github.com/yourusername/command-center](https://github.com/yourusername/command-center)
