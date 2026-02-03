# UI/UX Design Document

**Document:** UI/UX Design Specifications  
**Project:** CommandCenter  
**Version:** 1.0  
**Date:** February 2025

---

## 1. Design System

### 1.1 Color Palette

#### Primary Colors
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Primary | #3B82F6 | 59, 130, 246 | Buttons, Links, Active states |
| Primary Hover | #2563EB | 37, 99, 235 | Button hover |
| Primary Light | #DBEAFE | 219, 234, 254 | Backgrounds, Badges |

#### Secondary Colors
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Secondary | #10B981 | 16, 185, 129 | Success states, Confirm actions |
| Secondary Hover | #059669 | 5, 150, 105 | Button hover |

#### Status Colors
| Status | Color | Hex | Usage |
|--------|-------|-----|-------|
| Success | Green | #22C55E | Success messages, Active status |
| Warning | Yellow | #F59E0B | Warnings, Pending states |
| Error | Red | #EF4444 | Error messages, Delete actions |
| Info | Blue | #3B82F6 | Information messages |

#### Neutral Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Background | #F3F4F6 | Page backgrounds |
| Surface | #FFFFFF | Cards, Sidebar |
| Border | #E5E7EB | Borders, Dividers |
| Text Primary | #111827 | Headings, Primary text |
| Text Secondary | #6B7280 | Secondary text |
| Text Muted | #9CA3AF | Placeholders, Disabled text |

#### Dark Mode Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Background | #0F172A | Page backgrounds |
| Surface | #1E293B | Cards, Sidebar |
| Border | #334155 | Borders |
| Text Primary | #F1F5F9 | Headings |
| Text Secondary | #94A3B8 | Secondary text |

---

### 1.2 Typography

#### Font Family
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

#### Font Sizes
| Size | Pixels | REM | Line Height | Usage |
|------|--------|-----|-------------|-------|
| xs | 12px | 0.75rem | 1.5 | Small labels, captions |
| sm | 14px | 0.875rem | 1.5 | Body text, Inputs |
| base | 16px | 1rem | 1.6 | Default text |
| lg | 18px | 1.125rem | 1.5 | Lead text |
| xl | 20px | 1.25rem | 1.4 | Section headers |
| 2xl | 24px | 1.5rem | 1.3 | Page titles |
| 3xl | 30px | 1.875rem | 1.2 | Hero text |
| 4xl | 36px | 2.25rem | 1.1 | Display text |

#### Font Weights
| Weight | Value | Usage |
|--------|-------|-------|
| Regular | 400 | Body text |
| Medium | 500 | Labels, Subheadings |
| Semibold | 600 | Section headers |
| Bold | 700 | Page titles, Headings |

---

### 1.3 Spacing Scale

| Size | Pixels | REM | Variable |
|------|--------|-----|----------|
| 0 | 0px | 0rem | --space-0 |
| 1 | 4px | 0.25rem | --space-1 |
| 2 | 8px | 0.5rem | --space-2 |
| 3 | 12px | 0.75rem | --space-3 |
| 4 | 16px | 1rem | --space-4 |
| 5 | 20px | 1.25rem | --space-5 |
| 6 | 24px | 1.5rem | --space-6 |
| 8 | 32px | 2rem | --space-8 |
| 10 | 40px | 2.5rem | --space-10 |
| 12 | 48px | 3rem | --space-12 |
| 16 | 64px | 4rem | --space-16 |

---

### 1.4 Border Radius

| Size | Pixels | Usage |
|------|--------|-------|
| none | 0 | None |
| sm | 4px | Small buttons, Inputs |
| base | 6px | Cards, Tables |
| md | 8px | Buttons, Dropdowns |
| lg | 12px | Cards, Modals |
| xl | 16px | Large cards |
| full | 9999px | Pills, Avatars |

---

### 1.5 Shadows

| Size | Value | Usage |
|------|-------|-------|
| sm | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Subtle elevation |
| base | 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) | Cards, Dropdowns |
| md | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) | Modals, Popovers |
| lg | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) | Dialogs |
| xl | 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1) | Notifications |

---

## 2. Component Specifications

### 2.1 Buttons

#### Primary Button
```
Height: 40px (10 units)
Padding: 12px 24px (3 units x 6 units)
Border Radius: 8px
Background: #3B82F6
Text Color: #FFFFFF
Font Weight: 500
Hover: Background #2563EB
Disabled: Opacity 50%
```

#### Secondary Button
```
Height: 40px
Padding: 12px 24px
Border Radius: 8px
Background: #F3F4F6
Text Color: #374151
Border: 1px solid #E5E7EB
Hover: Background #E5E7EB
```

#### Danger Button
```
Height: 40px
Padding: 12px 24px
Border Radius: 8px
Background: #EF4444
Text Color: #FFFFFF
Hover: Background #DC2626
```

#### Icon Button
```
Size: 40px x 40px
Border Radius: 8px
Icon Size: 20px
```

#### Button Sizes
| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| sm | 32px | 8px 16px | 14px |
| md | 40px | 12px 24px | 14px |
| lg | 48px | 16px 32px | 16px |

---

### 2.2 Form Inputs

#### Text Input
```
Height: 44px
Padding: 10px 14px
Border Radius: 8px
Border: 1px solid #E5E7EB
Font Size: 14px
Focus Ring: 2px #3B82F6, 4px offset
```

#### Textarea
```
Min Height: 100px
Padding: 12px 14px
Border Radius: 8px
Border: 1px solid #E5E7EB
Resize: Vertical
```

#### Select
```
Height: 44px
Padding: 10px 14px
Border Radius: 8px
Border: 1px solid #E5E7EB
Dropdown Icon: Chevron down (16px)
```

#### Checkbox
```
Size: 18px x 18px
Border Radius: 4px
Border: 2px solid #D1D5DB
Checked Background: #3B82F6
Checkmark: White
```

#### Radio
```
Size: 18px (circle)
Border: 2px solid #D1D5DB
Checked Border: #3B82F6
Inner Circle: #3B82F6 (when selected)
```

---

### 2.3 Cards

#### Basic Card
```
Background: #FFFFFF
Border Radius: 12px
Border: 1px solid #E5E7EB
Padding: 24px
Shadow: sm
```

#### Elevated Card
```
Background: #FFFFFF
Border Radius: 16px
Padding: 32px
Shadow: md
```

---

### 2.4 Tables

#### Data Table
```
Header Background: #F9FAFB
Header Text: #374151, Semibold, 14px
Row Border: 1px solid #E5E7EB
Row Hover: #F3F4F6
Row Height: 56px
Cell Padding: 16px
Font Size: 14px
Pagination Height: 56px
```

---

### 2.5 Modals

#### Modal Container
```
Background: #FFFFFF
Border Radius: 16px
Width: 500px (max-width: 90vw)
Padding: 24px
Shadow: lg
Overlay: rgba(0, 0, 0, 0.5)
Animation: Fade in, Scale 0.95
```

#### Modal Header
```
Title Font: 18px, Semibold
Close Button: 32px x 32px, Top right
```

#### Modal Footer
```
Buttons: Primary + Secondary
Gap: 12px
```

---

### 2.6 Badges

#### Default Badge
```
Padding: 4px 10px
Border Radius: 9999px
Font Size: 12px
Font Weight: 500
```

#### Badge Variants
| Variant | Background | Text |
|---------|-----------|------|
| Primary | #DBEAFE | #1E40AF |
| Success | #DCFCE7 | #166534 |
| Warning | #FEF3C7 | #92400E |
| Error | #FEE2E2 | #991B1B |
| Neutral | #F3F4F6 | #374151 |

---

### 2.7 Alerts

#### Alert Container
```
Padding: 16px
Border Radius: 8px
Border Left: 4px
Icon: 20px
```

#### Alert Variants
| Variant | Background | Border | Icon |
|---------|-----------|--------|------|
| Info | #EFF6FF | #3B82F6 | Info |
| Success | #F0FDF4 | #22C55E | Check |
| Warning | #FFFBEB | #F59E0B | Alert |
| Error | #FEF2F2 | #EF4444 | XCircle |

---

### 2.8 Navigation

#### Sidebar
```
Width: 260px (expanded), 72px (collapsed)
Background: #FFFFFF
Border Right: 1px solid #E5E7EB
Logo Height: 40px
Nav Item Height: 44px
Nav Item Padding: 12px 16px
Active Background: #DBEAFE
Active Color: #1E40AF
Hover Background: #F3F4F6
```

#### Header
```
Height: 64px
Background: #FFFFFF
Border Bottom: 1px solid #E5E7EB
Search Bar Width: 320px
User Avatar: 36px x 36px
```

---

## 3. Layout Specifications

### 3.1 Grid System

```css
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.grid {
  display: grid;
  gap: 24px;
}

.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }

@media (max-width: 1024px) {
  .grid-cols-4 { grid-template-columns: repeat(2, 1fr); }
  .grid-cols-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .grid-cols-4,
  .grid-cols-3,
  .grid-cols-2 { grid-template-columns: 1fr; }
}
```

### 3.2 Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│                        Header (64px)                         │
├──────────────┬──────────────────────────────────────────────┤
│              │                                              │
│   Sidebar    │               Main Content                   │
│   (260px)    │                                              │
│              │                                              │
│              │                                              │
│              │                                              │
│              │                                              │
├──────────────┴──────────────────────────────────────────────┤
│                      Footer                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Page Wireframes

### 4.1 Login Page

```
┌─────────────────────────────────────────────────┐
│                                                 │
│           ┌─────────────────────┐              │
│           │      Logo           │              │
│           └─────────────────────┘              │
│                                                 │
│           ┌─────────────────────┐              │
│           │   Welcome Back      │              │
│           │   Sign in to...     │              │
│           └─────────────────────┘              │
│                                                 │
│           ┌─────────────────────┐              │
│           │  Email Address      │              │
│           └─────────────────────┘              │
│                                                 │
│           ┌─────────────────────┐              │
│           │  Password           │              │
│           └─────────────────────┘              │
│                                                 │
│           ┌─────────────────────┐              │
│           │   Sign In          │              │
│           └─────────────────────┘              │
│                                                 │
└─────────────────────────────────────────────────┘
```

### 4.2 Dashboard Overview

```
┌─────────────────────────────────────────────────────────────┐
│  Dashboard                                              User│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────┐ │
│  │  Total Users│ │Total Content│ │   Visits    │ │Reven. │ │
│  │     150     │ │     500     │ │   12,345    │ │ $4,320│ │
│  │   +12%      │ │    +5%      │ │   +8%       │ │+15%   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────┘ │
│                                                             │
│  ┌──────────────────────────────────┐ ┌──────────────────┐ │
│  │     Revenue Chart (Line)          │ │ Top Content     │ │
│  │                                  │ │                  │ │
│  │                                  │ │ 1. Article A     │ │
│  │                                  │ │ 2. Article B     │ │
│  │                                  │ │ 3. Article C     │ │
│  └──────────────────────────────────┘ └──────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              Recent Activity                           │ │
│  │  User X created new article • 2 hours ago              │ │
│  │  User Y updated settings • 3 hours ago                 │ │
│  │  User Z logged in • 5 hours ago                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4.3 User Management

```
┌─────────────────────────────────────────────────────────────┐
│  Users                                    [+ Add New User]  │
├─────────────────────────────────────────────────────────────┤
│  [Search...] [Filter: All Roles ▼]                        │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Name        │ Email            │ Role    │ Status │⚙│ │
│  ├────────────────────────────────────────────────────────┤ │
│  │  Admin       │ admin@example... │ Admin   │ Active │ │ │
│  │  Editor 1    │ editor@exampl... │ Editor  │ Active │ │ │
│  │  Viewer 1     │ viewer@exampl... │ Viewer  │ Active │ │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  [< Prev] 1 2 3 [Next >]                    Showing 1-10   │
└─────────────────────────────────────────────────────────────┘
```

### 4.4 Content Editor

```
┌─────────────────────────────────────────────────────────────┐
│  Content                                [Save] [Publish]   │
├─────────────────────────────────────────────────────────────┤
│  [← Back]                                                     │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Title                                               │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Category: [Select ▼]    Tags: [Add tag]             │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Content (Rich Text Editor)                            │ │
│  │                                                         │ │
│  │                                                         │ │
│  │                                                         │ │
│  │                                                         │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Featured Image: [Choose File] [Remove]                │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| xs | 0 - 639px | Mobile portrait |
| sm | 640px - 767px | Mobile landscape |
| md | 768px - 1023px | Tablet |
| lg | 1024px - 1279px | Small laptop |
| xl | 1280px - 1535px | Desktop |
| 2xl | 1536px+ | Large desktop |

---

## 6. Accessibility Requirements

### 6.1 Color Contrast
- **Normal text:** 4.5:1 minimum ratio
- **Large text:** 3:1 minimum ratio
- **UI components:** 3:1 minimum ratio

### 6.2 Keyboard Navigation
- All interactive elements must be focusable
- Visible focus indicator (2px outline, #3B82F6)
- Tab order follows visual order
- Skip links for main content

### 6.3 Screen Reader Support
- Semantic HTML structure
- ARIA labels where needed
- Alt text for images
- Dynamic content announcements

### 6.4 Form Accessibility
- Associated labels for all inputs
- Required fields indicated
- Error messages linked via aria-describedby
- Clear error descriptions

---

## 7. Animation Guidelines

### 7.1 Transition Durations
| Type | Duration | Usage |
|------|----------|-------|
| Fast | 150ms | Hover states, Simple interactions |
| Normal | 300ms | Default transitions |
| Slow | 500ms | Modal, Sidebar, Complex animations |

### 7.2 Easing Functions
```css
/* Default easing */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Fast out, slow in */
--ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Slow out, fast in */
--ease-in: cubic-bezier(0.4, 0, 1, 1);
```

---

## 8. Icons

### 8.1 Icon Library
- **Primary:** Lucide React
- **Size:** 20px (default), 16px (small), 24px (large)

### 8.2 Icon Usage
| Icon | Name | Usage |
|------|------|-------|
| → | ArrowRight | Navigation |
| ↓ | ChevronDown | Dropdowns |
| × | X | Close, Cancel |
| ✓ | Check | Success, Confirm |
| + | Plus | Add, Create |
| ✏️ | Edit | Edit action |
| 🗑️ | Trash | Delete action |
| 👤 | User | User profile |
| 📊 | BarChart | Analytics |
| ⚙️ | Settings | Settings |
| 📁 | Folder | Directory |
| 📄 | File | Document |

---

**Document Owner:** UX Designer  
**Last Updated:** February 2025
