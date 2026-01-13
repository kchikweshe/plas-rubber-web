# PlasRubber Design System - Google-Inspired UI/UX

## Overview
A modern, clean design system inspired by Google Material Design principles, focusing on clarity, spaciousness, and intuitive user experience.

## Design Philosophy

### Core Principles
1. **Clarity** - Every element has a clear purpose and meaning
2. **Efficiency** - Minimal cognitive load for users
3. **Consistency** - Unified visual language across all pages
4. **Delight** - Subtle animations and micro-interactions
5. **Accessibility** - WCAG 2.1 AA compliant

## Typography

### Font Families

#### Display Font - Playfair Display
- **Usage**: Headlines, titles, hero sections
- **Weights**: 400, 500, 600, 700, 800
- **Characteristics**: Elegant, serif, high-contrast
- **Example**: Page titles, product names, section headers

```css
font-family: 'Playfair Display', Georgia, serif;
```

#### Body Font - Inter
- **Usage**: Body text, UI elements, navigation
- **Weights**: Variable (400-700)
- **Characteristics**: Clean, modern, highly legible
- **Example**: Paragraphs, buttons, labels

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Type Scale

```
Hero Title:    5xl-7xl (48px-72px) - Playfair Display Bold
Page Title:    3xl-4xl (30px-36px) - Playfair Display Bold
Section Title: 2xl-3xl (24px-30px) - Playfair Display Bold
Subsection:    xl-2xl (20px-24px) - Playfair Display Semibold
Body Large:    lg (18px) - Inter Regular
Body:          base (16px) - Inter Regular
Body Small:    sm (14px) - Inter Regular
Caption:       xs (12px) - Inter Medium
```

## Color Palette

### Primary Colors (Blue)
```
Blue 50:  #EBF5FF - Backgrounds, subtle highlights
Blue 100: #E1EFFE - Light backgrounds
Blue 200: #C3DDFD - Borders, dividers
Blue 500: #3B82F6 - Primary action color
Blue 600: #2563EB - Hover states
Blue 700: #1D4ED8 - Active states
```

### Accent Colors
```
Amber 500: #F59E0B - Warm accents, badges
```

### Feedback Colors
```
Success: #10B981 - Success states, checkmarks
Error:   #EF4444 - Error states, warnings
Warning: #F59E0B - Warning states, alerts
```

### Neutral Colors
```
Gray 50:  #F9FAFB - Page backgrounds
Gray 100: #F3F4F6 - Card backgrounds
Gray 200: #E5E7EB - Borders, dividers
Gray 600: #4B5563 - Secondary text
Gray 700: #374151 - Body text
Gray 900: #111827 - Headings, primary text
White:    #FFFFFF - Cards, modals
```

## Spacing System

Based on 4px baseline grid:

```
xs:   4px   (0.25rem)
sm:   8px   (0.5rem)
md:   16px  (1rem)
lg:   24px  (1.5rem)
xl:   32px  (2rem)
2xl:  48px  (3rem)
3xl:  64px  (4rem)
4xl:  96px  (6rem)
```

## Layout

### Container Widths
```
Max Content Width: 1440px
Padding (Desktop): 48px (3rem)
Padding (Mobile):  24px (1.5rem)
```

### Grid System
```
Columns: 12-column grid
Gutter:  24px (1.5rem)
Product Grid: 3 columns (desktop), 2 (tablet), 1 (mobile)
```

## Components

### Buttons

#### Primary Button
```tsx
className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold
hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl
transform hover:-translate-y-0.5"
```

#### Secondary Button
```tsx
className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold
hover:bg-gray-50 transition-all shadow-md border border-gray-200"
```

#### Icon Button
```tsx
className="p-2.5 bg-blue-50 text-blue-600 rounded-full
hover:bg-blue-100 transition-colors"
```

### Cards

#### Product Card
- Border radius: 1rem (rounded-2xl)
- Border: 1px solid gray-200
- Shadow: Soft on default, Large on hover
- Hover effect: Lift (-4px translate-y) + scale image
- Transition: 300ms ease-out

```tsx
className="block bg-white rounded-2xl overflow-hidden border border-gray-200
hover:shadow-large transition-all duration-300 hover:-translate-y-1"
```

#### Content Card
- Border radius: 1.5rem (rounded-3xl)
- Background: White
- Padding: 2rem (32px)
- Shadow: Soft

### Navigation

#### Header
- Height: Auto (adaptive)
- Background: White with 80% opacity + backdrop blur
- Position: Sticky top
- Border: 1px solid gray-200 (bottom)
- Shadow: sm

#### Nav Links
- Font size: 14px (sm)
- Font weight: 500 (medium)
- Padding: 1rem horizontal, 0.5rem vertical
- Border radius: 0.5rem (rounded-lg)
- Hover: Gray-50 background

### Forms

#### Input Fields
```tsx
className="w-72 px-4 py-2.5 pl-10 text-sm border border-gray-200
rounded-full bg-gray-50 focus:outline-none focus:ring-2
focus:ring-blue-500 focus:bg-white transition-all"
```

#### Search Bar
- Border radius: Full (rounded-full)
- Background: Gray-50
- Focus: White background + Blue ring
- Icon: Left-aligned, Gray-400

## Shadows

```css
soft:   0 2px 8px rgba(0, 0, 0, 0.04)
medium: 0 4px 16px rgba(0, 0, 0, 0.08)
large:  0 8px 32px rgba(0, 0, 0, 0.12)
```

## Border Radius

```css
sm:  0.25rem (4px)
md:  0.5rem (8px)
lg:  0.75rem (12px)
xl:  1rem (16px)
2xl: 1.5rem (24px)
3xl: 2rem (32px)
full: 9999px (pills/circles)
```

## Animations

### Hover Transitions
```css
transition: all 300ms ease-out;
```

### Lift Effect
```css
transform: translateY(-4px);
```

### Image Zoom
```css
transform: scale(1.05);
transition: transform 500ms ease-out;
```

### Blob Animation (Hero)
```css
@keyframes blob {
  0%   { transform: translate(0px, 0px) scale(1); }
  33%  { transform: translate(30px, -50px) scale(1.1); }
  66%  { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
animation: blob 7s infinite;
```

## Page Layouts

### Homepage
1. **Hero Section**
   - Full-width gradient background (blue-50 to indigo-50)
   - 2-column layout (content + visual)
   - Large headline (6xl-7xl)
   - CTA buttons (primary + secondary)
   - Stats bar with metrics

2. **Categories Section**
   - White background
   - 4-column grid (responsive to 2 on mobile)
   - Hover lift effect on cards

3. **Featured Products**
   - Gray-50 background
   - Product grid with 3 columns

4. **Why Choose Us**
   - White background
   - 3-column feature cards with icons

### Product Detail Page
1. **Breadcrumb Navigation**
2. **2-Column Layout**
   - Left: Large product image in rounded card
   - Right: Product info, pricing, actions
3. **Pricing Card** with dual currency display
4. **Action Buttons** (Buy Now + Add to Cart)
5. **Feature List** with checkmarks

### Product Grid
- Responsive: 3 cols (lg) → 2 cols (md) → 1 col (sm)
- Gap: 24px (1.5rem)
- Cards with hover effects

## Best Practices

### Do's ✅
- Use Playfair Display for all headings
- Use Inter for body text and UI elements
- Maintain 4px baseline grid for spacing
- Use rounded-full for buttons and badges
- Apply subtle hover effects (lift + shadow)
- Use semantic color names (gray-900 vs #111827)
- Maintain consistent padding on containers
- Use aspect-square for product images

### Don'ts ❌
- Don't mix multiple heading fonts
- Don't use arbitrary spacing values
- Don't use sharp corners on interactive elements
- Don't use heavy shadows
- Don't use multiple primary colors
- Don't forget hover states
- Don't use small touch targets (<44px)
- Don't use low-contrast text

## Accessibility

### Color Contrast
- Body text: 4.5:1 minimum (WCAG AA)
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum

### Focus States
All interactive elements have visible focus rings:
```css
focus:outline-none focus:ring-2 focus:ring-blue-500
```

### Touch Targets
Minimum size: 44x44px for all interactive elements

### Keyboard Navigation
- Logical tab order
- Skip links for navigation
- Arrow key support for menus

## Responsive Breakpoints

```css
sm:  640px  - Small tablets
md:  768px  - Tablets
lg:  1024px - Desktop
xl:  1280px - Large desktop
2xl: 1536px - Extra large desktop
```

## Implementation Examples

### Hero Section
```tsx
<section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50">
  <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
    <h1 className="text-5xl lg:text-6xl xl:text-7xl font-playfair
                   font-bold text-gray-900 leading-[1.1]">
      Premium Plastics & Rubber Products
    </h1>
  </div>
</section>
```

### Product Card
```tsx
<Link className="group block bg-white rounded-2xl overflow-hidden
                border border-gray-200 hover:shadow-large
                transition-all duration-300 hover:-translate-y-1">
  <div className="relative aspect-square bg-gray-100">
    <img className="w-full h-full object-cover
                   group-hover:scale-105 transition-transform duration-500" />
  </div>
  <div className="p-5">
    <h3 className="font-semibold text-gray-900
                   group-hover:text-blue-600 transition-colors">
      Product Name
    </h3>
  </div>
</Link>
```

## Resources

- [Google Material Design](https://material.io/design)
- [Inter Font](https://rsms.me/inter/)
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)
- [Tailwind CSS](https://tailwindcss.com)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## Changelog

### v2.0.0 - Google-Inspired Redesign
- Switched from Oswald to Inter + Playfair Display
- Implemented Material Design-inspired color palette
- Added soft shadows and rounded corners throughout
- Created hero section with gradient backgrounds
- Updated all components with modern styling
- Added smooth animations and transitions
- Implemented responsive design patterns
- Added comprehensive footer
