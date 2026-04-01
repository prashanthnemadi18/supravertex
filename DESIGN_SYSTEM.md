# Design System

## 🎨 Color Palette

### Primary Color - Blue
- **Primary**: `#2563eb` (Blue 600)
- **Primary Dark**: `#1e40af` (Blue 800)
- **Primary Light**: `#3b82f6` (Blue 500)

### Secondary Colors
- **Gray**: `#64748b` (Slate 500)
- **Gray Dark**: `#475569` (Slate 600)
- **Gray Light**: `#94a3b8` (Slate 400)

### Background Colors
- **White**: `#ffffff`
- **Gray 50**: `#f8fafc`
- **Gray 100**: `#f1f5f9`
- **Blue 50**: `#eff6ff`
- **Blue 100**: `#dbeafe`

### Text Colors
- **Primary Text**: `#1e293b` (Slate 800)
- **Secondary Text**: `#64748b` (Slate 500)
- **White Text**: `#ffffff`

## 📝 Typography

### Font Family
- **Primary**: Inter
- **Fallback**: system-ui, sans-serif

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extrabold: 800

### Font Sizes
- **Headings**:
  - H1: 3rem (48px) - 3.75rem (60px)
  - H2: 2.25rem (36px) - 3rem (48px)
  - H3: 1.5rem (24px) - 1.875rem (30px)
  - H4: 1.25rem (20px)

- **Body**:
  - Large: 1.25rem (20px)
  - Regular: 1rem (16px)
  - Small: 0.875rem (14px)
  - Extra Small: 0.75rem (12px)

## 🎯 Components

### Buttons

**Primary Button**
- Background: Blue 600 (`#2563eb`)
- Text: White
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Blue 700 (`#1d4ed8`)

**Secondary Button**
- Background: Transparent
- Border: 2px solid Gray 300
- Text: Gray 700
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Border Blue 600, Text Blue 600

### Cards
- Background: White
- Border: 1px solid Gray 200
- Border Radius: 12px
- Padding: 24px - 32px
- Hover: Border Blue 600, Shadow Large

### Icons
- Size: 16px - 64px
- Color: Blue 600 for primary actions
- Background: Blue 100 for icon containers

## 📐 Spacing

### Padding
- Small: 16px
- Medium: 24px
- Large: 32px
- Extra Large: 48px

### Margins
- Section Spacing: 80px - 96px
- Element Spacing: 16px - 32px

### Container
- Max Width: 1280px (7xl)
- Padding: 24px (mobile), 32px (desktop)

## 🎭 Effects

### Shadows
- Small: `0 1px 2px 0 rgb(0 0 0 / 0.05)`
- Medium: `0 4px 6px -1px rgb(0 0 0 / 0.1)`
- Large: `0 10px 15px -3px rgb(0 0 0 / 0.1)`

### Transitions
- Duration: 200ms - 300ms
- Easing: ease-in-out

### Border Radius
- Small: 8px
- Medium: 12px
- Large: 16px
- Extra Large: 24px
- Full: 9999px (pills)

## 🖼️ Layout

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Grid
- Columns: 1 (mobile), 2 (tablet), 3 (desktop)
- Gap: 24px - 32px

## ✨ Best Practices

1. **Consistency**: Use the same blue color throughout
2. **Simplicity**: Clean, minimal design without excessive decoration
3. **Professionalism**: Business-appropriate styling
4. **Accessibility**: High contrast ratios, readable fonts
5. **Responsiveness**: Mobile-first approach
6. **Performance**: Optimized images and minimal animations

## 🚫 What to Avoid

- ❌ Multiple bright colors
- ❌ Emoji icons in production
- ❌ Excessive animations
- ❌ Gradient text effects
- ❌ Overly rounded corners
- ❌ Heavy shadows
- ❌ Complex patterns

## ✅ What to Use

- ✅ Single primary color (Blue)
- ✅ Professional icons (React Icons)
- ✅ Subtle transitions
- ✅ Clean typography
- ✅ Standard border radius
- ✅ Light shadows
- ✅ Simple backgrounds
