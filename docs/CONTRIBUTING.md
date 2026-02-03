# Contributing to CommandCenter

Cảm ơn bạn đã quan tâm đóng góp cho dự án CommandCenter! 🎉

## 📋 Mục lục

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Coding Standards](#coding-standards)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Feature Requests](#feature-requests)

---

## Code of Conduct

Dự án này tuân theo [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/version/2/1/code_of_conduct.html). Bằng việc đóng góp, bạn đồng ý tuân thủ các quy tắc này.

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- pnpm (recommended)

### Setting Up Development Environment

1. Fork repository trên GitHub
2. Clone fork về máy local:

```bash
git clone https://github.com/YOUR_USERNAME/command-center.git
cd command-center
```

3. Thêm upstream remote:

```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/command-center.git
```

4. Cài đặt dependencies:

```bash
# Frontend
cd frontend
pnpm install

# Backend
cd ../backend
pnpm install
```

5. Tạo feature branch:

```bash
git checkout -b feature/your-feature-name
```

## Development Process

### 1. Keep Your Fork Updated

```bash
git fetch upstream
git checkout main
git merge upstream/main
git checkout your-feature-branch
git rebase main
```

### 2. Make Changes

Thực hiện thay đổi code theo coding standards.

### 3. Test Your Changes

```bash
# Backend
cd backend
pnpm test          # Run all tests
pnpm test:watch    # Watch mode
pnpm test:coverage # Coverage report

# Frontend
cd ../frontend
pnpm test
pnpm lint          # Check linting
```

### 4. Commit Changes

Sử dụng conventional commit messages:

```
feat: Add new user management feature
fix: Resolve login redirect issue
docs: Update API documentation
style: Format code with Prettier
refactor: Extract user validation logic
test: Add unit tests for auth middleware
chore: Update dependencies
```

### 5. Push Changes

```bash
git add .
git commit -m "Your commit message"
git push origin feature/your-feature-name
```

## Coding Standards

### General

- Follow DRY (Don't Repeat Yourself) principle
- Write meaningful variable and function names
- Keep functions small and focused
- Use comments for complex logic only
- Avoid magic numbers and strings

### TypeScript

```typescript
// ✅ Good
interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

async function createUser(data: CreateUserDTO): Promise<User> {
  // ...
}

// ❌ Bad
interface UserData {
  id: number;
  u: string;
  e: string;
  r: string;
}

function createUser(data: any): any {
  // ...
}
```

### React Components

```tsx
// ✅ Good - Functional component with hooks
interface Props {
  user: User;
  onUpdate: (user: User) => void;
}

export const UserCard: React.FC<Props> = ({ user, onUpdate }) => {
  return (
    <Card>
      <h2>{user.username}</h2>
    </Card>
  );
};

// ❌ Bad - Class component without reason
class UserCard extends React.Component<Props> {
  render() {
    // ...
  }
}
```

### API Routes

```typescript
// ✅ Good
router.get('/users', authenticate, authorize(['admin']), getUsers);
router.post('/users', validate(userSchema), createUser);

// ❌ Bad
router.get('/users', async (req, res) => {
  // Logic mixed with route definition
});
```

### Database Queries

```typescript
// ✅ Good - Using Prisma
const users = await prisma.user.findMany({
  where: { isActive: true },
  include: { posts: true },
});

// ❌ Bad - Raw SQL when not needed
const users = await db.query('SELECT * FROM users WHERE is_active = true');
```

### Git Commits

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools

**Example:**
```
feat(users): Add user profile page

- Implemented user profile with avatar upload
- Added activity history section
- Integrated with existing user service

Closes #123
```

## Pull Request Process

### Before Submitting

1. Ensure all tests pass
2. Run linting and formatting
3. Update documentation if needed
4. Write clear PR description

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change (fix or feature that would cause existing functionality to change)
- [ ] Documentation update

## How Has This Been Tested?
Describe the tests you ran to verify your changes

## Screenshots (if applicable)
Add screenshots to help explain your changes

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review of my code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
```

### Review Process

1.至少一位维护者审查您的PR
2. 可能需要进行更改
3. 合并后，删除您的特征分支

## Reporting Bugs

使用GitHub Issues报告错误时请包含：

- **标题**: 清晰的错误描述
- **描述**: 详细说明问题
- **复现步骤**: 逐步说明如何复现
- **预期行为**: 您期望的结果
- **实际行为**: 实际发生的情况
- **截图**: 如果适用
- **环境**: Node版本、操作系统等
- **日志**: 相关错误日志

## Feature Requests

提交功能请求时请包含：

- **问题描述**: 您想解决什么问题
- **解决方案**: 您建议的解决方案
- **替代方案**: 您考虑过的其他方案
- **使用场景**: 谁会使用此功能，何时使用

## Style Guide Exceptions

如果有正当理由偏离这些准则，请在PR描述中说明原因。

## Questions?

如有疑问，请：
1. 检查现有文档
2. 搜索已关闭的issues
3. 在GitHub Discussions中提问
4. 联系维护者

感谢您的贡献！ 🙏
