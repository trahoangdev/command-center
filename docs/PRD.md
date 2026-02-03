# Product Requirements Document (PRD)
# CommandCenter - Hệ thống quản lý thông tin

**Version:** 1.0  
**Status:** Draft  
**Created:** February 2025

---

## 1. Executive Summary

### 1.1 Mục tiêu dự án
Xây dựng một hệ thống CommandCenter hoàn chỉnh để quản lý hệ thống thông tin, bao gồm quản lý người dùng, nội dung, analytics và cài đặt hệ thống.

### 1.2 Phạm vi
- **In Scope:** CommandCenter frontend + backend API
- **Out of Scope:** Mobile app, Public-facing website

### 1.3 Đối tượng sử dụng
- Quản trị viên hệ thống (Admin)
- Người chỉnh sửa nội dung (Editor)
- Người xem (Viewer)

---

## 2. User Stories

| ID | User | Story | Priority |
|----|------|-------|----------|
| US01 | Admin | Tôi muốn đăng nhập vào hệ thống để quản lý | Must Have |
| US02 | Admin | Tôi muốn xem danh sách và quản lý người dùng | Must Have |
| US03 | Admin | Tôi muốn phân quyền cho người dùng khác | Must Have |
| US04 | Admin | Tôi muốn xem thống kê tổng quan hệ thống | Must Have |
| US05 | Editor | Tôi muốn tạo và chỉnh sửa nội dung | Must Have |
| US06 | Editor | Tôi muốn upload hình ảnh và file đa phương tiện | Should Have |
| US07 | Viewer | Tôi muốn xem thống kê mà không thể chỉnh sửa | Should Have |
| US08 | Admin | Tôi muốn xem log hoạt động của hệ thống | Should Have |

---

## 3. Functional Requirements

### 3.1 Authentication & Authorization

#### FR-01: Đăng nhập
- **Mô tả:** Người dùng phải đăng nhập để truy cập dashboard
- **Yêu cầu:**
  - Email/Username + Password
  - JWT token-based authentication
  - Token expiration: 24 giờ
  - Refresh token mechanism

#### FR-02: Phân quyền (RBAC)
- **Mô tả:** Hệ thống hỗ trợ 3 role
- **Permissions:**
  | Feature | Admin | Editor | Viewer |
  |---------|-------|--------|--------|
  | User Management | ✅ | ❌ | ❌ |
  | Content CRUD | ✅ | ✅ | ❌ |
  | View Analytics | ✅ | ✅ | ✅ |
  | System Settings | ✅ | ❌ | ❌ |
  | View Logs | ✅ | ❌ | ❌ |

### 3.2 User Management

#### FR-03: Danh sách người dùng
- Hiển thị bảng với: ID, Username, Email, Role, Status, Created At
- Pagination
- Search theo username/email
- Filter theo role

#### FR-04: Thêm người dùng
- Form fields: Username, Email, Password, Role
- Validation: Email đúng format, password >= 8 chars

#### FR-05: Chỉnh sửa người dùng
- Cập nhật thông tin (trừ password)
- Thay đổi role
- Activate/Deactivate user

#### FR-06: Xóa người dùng
- Soft delete (thay đổi status)
- Xác nhận trước khi xóa

### 3.3 Content Management

#### FR-07: Quản lý bài viết/sản phẩm
- CRUD operations cho nội dung
- Fields: Title, Body, Status, Category, Tags, Author
- Status: Draft, Published, Archived

#### FR-08: Media Upload
- Upload hình ảnh (JPG, PNG, GIF)
- Upload tài liệu (PDF, DOCX)
- Max file size: 10MB

### 3.4 Dashboard & Analytics

#### FR-09: Dashboard tổng quan
- **Stats cards:**
  - Tổng số users
  - Tổng số content
  - Lượt truy cập hôm nay
  - Doanh thu (nếu có)
- **Charts:**
  - Biểu đồ doanh thu theo tháng
  - Biểu đồ user đăng ký theo tuần
  - Top content được xem nhiều nhất

#### FR-10: Activity Logs
- Log tất cả actions quan trọng
- Thông tin: User, Action, Details, Timestamp
- Filter và search logs

### 3.5 System Settings

#### FR-11: Cài đặt chung
- Site name
- Logo
- Contact email
- Timezone

#### FR-12: Email Settings
- SMTP configuration
- Email templates

---

## 4. Non-Functional Requirements

### 4.1 Performance
- Page load time: < 3 seconds
- API response time: < 500ms
- Support 1000 concurrent users

### 4.2 Security
- HTTPS only
- Password hashing: bcrypt
- SQL injection prevention
- XSS protection
- Rate limiting: 100 requests/minute

### 4.3 Scalability
- RESTful API design
- Database indexing
- Caching layer (Redis)

### 4.4 Availability
- 99.5% uptime
- Automated backups

---

## 5. UI/UX Requirements

### 5.1 Design Principles
- Clean, modern UI
- Responsive design (Desktop, Tablet)
- Dark/Light mode toggle
- Accessible (WCAG 2.1)

### 5.2 Color Scheme
- Primary: #3B82F6 (Blue)
- Secondary: #10B981 (Green)
- Danger: #EF4444 (Red)
- Warning: #F59E0B (Yellow)
- Background: #F3F4F6 (Light)
- Text: #1F2937 (Dark)

### 5.3 Layout
- Left sidebar navigation
- Top header với user menu
- Breadcrumb navigation
- Mobile hamburger menu

---

## 6. Data Requirements

### 6.1 Database Schema
Xem chi tiết tại: [Database Schema](database-schema.md)

### 6.2 Data Retention
- Logs: 90 ngày
- Deleted items: 30 ngày trước khi permanent delete
- Backups: Giữ 30 ngày

---

## 7. API Requirements

### 7.1 API Endpoints
Xem chi tiết tại: [API Documentation](api-docs.md)

### 7.2 Response Format
```json
{
  "success": true,
  "data": { ... },
  "message": "Success",
  "timestamp": "2025-02-03T10:00:00Z"
}
```

### 7.3 Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": [...]
  }
}
```

---

## 8. Security Requirements

### 8.1 Authentication Flow
```
User Login → Validate Credentials → Generate JWT → Return Token
```

### 8.2 Protected Routes
- Tất cả /api/* routes yêu cầu Authorization header
- Format: `Bearer <token>`

### 8.3 CORS Policy
- Allow origins: localhost, production domain
- Methods: GET, POST, PUT, DELETE
- Headers: Content-Type, Authorization

---

## 9. Testing Requirements

### 9.1 Unit Testing
- Coverage: > 80%
- Framework: Jest (React), pytest (Python)

### 9.2 Integration Testing
- API endpoint testing
- Database integration

### 9.3 E2E Testing
- User flows: Login → Dashboard → CRUD operations
- Framework: Cypress

---

## 10. Deployment Requirements

### 10.1 Environment
- **Development:** Localhost
- **Staging:** Separate staging server
- **Production:** Cloud platform (AWS/GCP/Azure)

### 10.2 CI/CD Pipeline
- Auto deploy on merge to main
- Automated tests before deployment
- Rollback capability

### 10.3 Monitoring
- Error logging: Sentry
- Performance: New Relic
- Uptime monitoring

---

## 11. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Security vulnerabilities | High | Medium | Regular security audits, dependency updates |
| Performance issues | Medium | Low | Load testing, caching, optimization |
| Scope creep | Medium | High | Strict PR review, requirement freeze |

---

## 12. Timeline

| Phase | Deliverables | Duration |
|-------|--------------|----------|
| Phase 1 | Setup + Database | 1 tuần |
| Phase 2 | Auth + RBAC | 1 tuần |
| Phase 3 | User Management | 1 tuần |
| Phase 4 | Dashboard + Charts | 1 tuần |
| Phase 5 | Content Management | 1 tuần |
| Phase 6 | Analytics + Logs | 1 tuần |
| Phase 7 | Testing + Bug fixes | 1 tuần |

**Total: 7 tuần**

---

## 13. Acceptance Criteria

- [ ] Đăng nhập/đăng xuất hoạt động đúng
- [ ] Phân quyền được enforce ở cả frontend và backend
- [ ] CRUD users hoàn chỉnh
- [ ] Dashboard hiển thị đúng stats
- [ ] Charts render chính xác
- [ ] Content CRUD hoạt động
- [ ] Activity logs được ghi
- [ ] Tất cả tests pass (>80% coverage)
- [ ] Security audit passed

---

## 14. Appendix

### A. Glossary
- **RBAC:** Role-Based Access Control
- **JWT:** JSON Web Token
- **CRUD:** Create, Read, Update, Delete

### B. References
- [Technical Specifications](technical-specs.md)
- [Database Schema](database-schema.md)
- [API Documentation](api-docs.md)
- [UI/UX Mockups](ui-design.md)

---

**Document Owner:** Project Manager  
**Last Updated:** February 2025  
**Next Review:** March 2025
