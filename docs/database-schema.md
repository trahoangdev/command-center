# Database Schema Documentation

**Document:** Database Schema  
**Project:** CommandCenter  
**Version:** 1.0  
**Date:** February 2025

---

## 1. Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────────┐       ┌─────────────┐
│    Users    │       │    Contents     │       │    Media    │
├─────────────┤       ├─────────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ author_id (FK)  │       │ id (PK)     │
│ username    │       │ id (PK)         │◄──────│ content_id  │
│ email       │       │ title           │       │ filename    │
│ password    │       │ body            │       │ url         │
│ role        │       │ status          │       │ type        │
│ is_active   │       │ category        │       │ size        │
│ created_at  │       │ tags            │       │ created_at  │
│ updated_at  │       │ created_at      │       └─────────────┘
└─────────────┘       │ updated_at      │              │
        │             └─────────────────┘              │
        │                                            │
        │                                            │
        ▼                                            │
┌──────────────────────────────────┐                  │
│       Activity Logs              │                  │
├──────────────────────────────────┤                  │
│ id (PK)                          │                  │
│ user_id (FK)                     │──────────────────┘
│ action                           │
│ details (JSON)                   │
│ ip_address                       │
│ user_agent                       │
│ created_at                       │
└──────────────────────────────────┘

┌─────────────┐
│   Settings  │
├─────────────┤
│ id (PK)     │
│ key (UK)    │
│ value (JSON)│
│ created_at  │
│ updated_at  │
└─────────────┘
```

---

## 2. Tables Definition

### 2.1 Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'editor', 'viewer')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);

-- Comments
COMMENT ON TABLE users IS 'Stores all user accounts with authentication and authorization data';
COMMENT ON COLUMN users.role IS 'Determines user permissions: admin (full access), editor (content), viewer (read-only)';
```

**Sample Data:**
```sql
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@example.com', '$2b$10$...', 'admin'),
('editor1', 'editor@example.com', '$2b$10$...', 'editor'),
('viewer1', 'viewer@example.com', '$2b$10$...', 'viewer');
```

### 2.2 Contents Table

```sql
CREATE TABLE contents (
    id SERIAL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    body TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    category VARCHAR(100),
    tags TEXT[] DEFAULT '{}',
    author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_contents_author ON contents(author_id);
CREATE INDEX idx_contents_status ON contents(status);
CREATE INDEX idx_contents_category ON contents(category);
CREATE INDEX idx_contents_created_at ON contents(created_at DESC);
CREATE INDEX idx_contents_tags ON contents USING GIN(tags);

-- Comments
COMMENT ON TABLE contents IS 'Main content table for articles, products, or any managed content';
COMMENT ON COLUMN contents.status IS 'Content lifecycle: draft (working), published (live), archived (archived)';
COMMENT ON COLUMN contents.tags IS 'Array of tags for content categorization and filtering';
```

**Sample Data:**
```sql
INSERT INTO contents (title, body, status, category, tags, author_id) VALUES
('Welcome to Our Platform', 'This is the introduction...', 'published', 'General', ARRAY['intro', 'welcome'], 1),
('Product Features Overview', 'Here are our main features...', 'published', 'Products', ARRAY['features', 'product'], 2);
```

### 2.3 Media Table

```sql
CREATE TABLE media (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    url VARCHAR(1000) NOT NULL,
    mime_type VARCHAR(100),
    file_size BIGINT NOT NULL,
    content_id INTEGER REFERENCES contents(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_media_content ON media(content_id);
CREATE INDEX idx_media_mime_type ON media(mime_type);
CREATE INDEX idx_media_created_at ON media(created_at DESC);

-- Comments
COMMENT ON TABLE media IS 'Stores uploaded files including images, documents, and other media';
COMMENT ON COLUMN media.file_size IS 'File size in bytes';
```

### 2.4 Activity Logs Table

```sql
CREATE TABLE activity_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    details JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_activity_logs_user ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_action ON activity_logs(action);
CREATE INDEX idx_activity_logs_created ON activity_logs(created_at DESC);
CREATE INDEX idx_activity_logs_user_action ON activity_logs(user_id, action);

-- Comments
COMMENT ON TABLE activity_logs IS 'Audit trail for all user actions in the system';
COMMENT ON COLUMN activity_logs.action IS 'Predefined action types: login, logout, create_user, update_content, etc.';
```

**Sample Data:**
```sql
INSERT INTO activity_logs (user_id, action, details, ip_address) VALUES
(1, 'login', '{"method": "password"}', '192.168.1.100'),
(1, 'create_user', '{"username": "newuser"}', '192.168.1.100');
```

### 2.5 Settings Table

```sql
CREATE TABLE settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) NOT NULL UNIQUE,
    value JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_settings_key ON settings(key);

-- Comments
COMMENT ON TABLE settings IS 'Dynamic system settings stored as key-value pairs';
```

**Sample Data:**
```sql
INSERT INTO settings (key, value) VALUES
('site_name', '"Admin Dashboard"'),
('site_logo', '"/uploads/logo.png"'),
('contact_email', '"admin@example.com"'),
('timezone', '"Asia/Ho_Chi_Minh"'),
('email_smtp', '{"host": "smtp.example.com", "port": 587}');
```

---

## 3. Enums Reference

### 3.1 User Roles
| Value | Description | Permissions |
|-------|-------------|-------------|
| admin | Administrator | Full access to all features |
| editor | Content Editor | Manage content, view analytics |
| viewer | Viewer | Read-only access |

### 3.2 Content Status
| Value | Description |
|-------|-------------|
| draft | Work in progress, not visible |
| published | Live and visible to users |
| archived | No longer active, preserved |

---

## 4. Triggers & Functions

### 4.1 Updated At Trigger

```sql
-- Function to auto-update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contents_updated_at BEFORE UPDATE ON contents
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 4.2 Activity Log Trigger

```sql
-- Function to log content changes
CREATE OR REPLACE FUNCTION log_content_changes()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO activity_logs (user_id, action, details)
        VALUES (NEW.author_id, 'create_content', json_build_object('content_id', NEW.id, 'title', NEW.title));
        RETURN NEW;
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO activity_logs (user_id, action, details)
        VALUES (NEW.author_id, 'update_content', json_build_object('content_id', NEW.id, 'changes', NEW));
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO activity_logs (user_id, action, details)
        VALUES (OLD.author_id, 'delete_content', json_build_object('content_id', OLD.id, 'title', OLD.title));
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

CREATE TRIGGER content_activity_log AFTER INSERT OR UPDATE OR DELETE ON contents
    FOR EACH ROW EXECUTE FUNCTION log_content_changes();
```

---

## 5. Views

### 5.1 User Activity Summary View

```sql
CREATE VIEW user_activity_summary AS
SELECT
    u.id,
    u.username,
    u.email,
    u.role,
    COUNT(DISTINCT al.id) as total_actions,
    COUNT(DISTINCT CASE WHEN al.action = 'login' THEN al.id END) as login_count,
    MAX(al.created_at) as last_activity
FROM users u
LEFT JOIN activity_logs al ON u.id = al.user_id
GROUP BY u.id;
```

### 5.2 Content Statistics View

```sql
CREATE VIEW content_statistics AS
SELECT
    status,
    COUNT(*) as count,
    DATE_TRUNC('day', created_at) as date
FROM contents
GROUP BY status, DATE_TRUNC('day', created_at)
ORDER BY date DESC;
```

---

## 6. Migrations

### 6.1 Initial Migration (001_initial.sql)

```sql
-- Create ENUM types
CREATE TYPE user_role AS ENUM ('admin', 'editor', 'viewer');
CREATE TYPE content_status AS ENUM ('draft', 'published', 'archived');

-- Create tables
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'viewer',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contents (
    id SERIAL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    body TEXT NOT NULL,
    status content_status NOT NULL DEFAULT 'draft',
    category VARCHAR(100),
    tags TEXT[] DEFAULT '{}',
    author_id INTEGER NOT NULL REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE media (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    url VARCHAR(1000) NOT NULL,
    mime_type VARCHAR(100),
    file_size BIGINT NOT NULL,
    content_id INTEGER REFERENCES contents(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE activity_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    details JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) NOT NULL UNIQUE,
    value JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_contents_author ON contents(author_id);
CREATE INDEX idx_contents_status ON contents(status);
CREATE INDEX idx_activity_logs_user ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_created ON activity_logs(created_at DESC);

-- Insert default admin user
INSERT INTO users (username, email, password, role)
VALUES ('admin', 'admin@example.com', '$2b$10$placeholderhash', 'admin');
```

---

## 7. Backup & Recovery

### 7.1 Backup Script

```bash
#!/bin/bash
# backup.sh

BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="admin_dashboard"

# Create backup
pg_dump -U postgres -Fc "$DB_NAME" > "$BACKUP_DIR/backup_$DATE.dump"

# Delete backups older than 30 days
find "$BACKUP_DIR" -name "*.dump" -mtime +30 -delete

echo "Backup completed: backup_$DATE.dump"
```

### 7.2 Restore Command

```bash
pg_restore -U postgres -d admin_dashboard backup_20250203_120000.dump
```

---

## 8. Data Dictionary

| Table | Column | Data Type | Nullable | Default | Description |
|-------|--------|-----------|----------|---------|-------------|
| users | id | SERIAL | NO | | Primary key |
| users | username | VARCHAR(50) | NO | | Unique username |
| users | email | VARCHAR(255) | NO | | Unique email |
| users | password | VARCHAR(255) | NO | | Bcrypt hash |
| users | role | VARCHAR(20) | NO | 'viewer' | User role |
| users | is_active | BOOLEAN | NO | TRUE | Account status |
| users | created_at | TIMESTAMP | NO | CURRENT_TIMESTAMP | Creation time |
| users | updated_at | TIMESTAMP | NO | CURRENT_TIMESTAMP | Last update |
| contents | id | SERIAL | NO | | Primary key |
| contents | title | VARCHAR(500) | NO | | Content title |
| contents | body | TEXT | NO | | HTML/Text content |
| contents | status | VARCHAR(20) | NO | 'draft' | Content status |
| contents | category | VARCHAR(100) | YES | | Category |
| contents | tags | TEXT[] | YES | '{}' | Tags array |
| contents | author_id | INTEGER | NO | | FK to users |
| contents | created_at | TIMESTAMP | NO | CURRENT_TIMESTAMP | Creation time |
| contents | updated_at | TIMESTAMP | NO | CURRENT_TIMESTAMP | Last update |

---

**Document Owner:** Database Administrator  
**Last Updated:** February 2025
