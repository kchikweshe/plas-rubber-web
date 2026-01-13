# Dark/Light Mode Theme Guide

## Current Implementation Status

✅ **Implemented:**
- ThemeContext with dark/light mode support
- Theme toggle button in Header
- LocalStorage persistence
- System preference detection
- Tailwind dark mode class strategy
- Updated globals.css with both modes

## How It Works

### 1. Theme Context

Located in `src/contexts/ThemeContext.tsx`:
- Provides `theme` state ('dark' | 'light')
- Provides `toggleTheme()` function
- Persists theme to localStorage
- Detects system preference on first load
- Applies theme class to `<html>` element

### 2. Theme Toggle Button

Located in `src/components/Header.tsx`:
- Sun icon in dark mode (click to switch to light)
- Moon icon in light mode (click to switch to dark)
- Tooltip shows current action

### 3. CSS Implementation

Updated `src/styles/globals.css`:
- `.dark` class for dark mode styles
- `.light` class for light mode styles
- Separate scrollbar styles for each mode

### 4. Tailwind Configuration

`tailwind.config.js` has `darkMode: 'class'` which enables class-based dark mode.

## Using Dark/Light Mode in Components

### Method 1: Tailwind Dark Mode Classes (Recommended)

```tsx
<div className="bg-white dark:bg-plas-darker">
  <h1 className="text-gray-900 dark:text-plas-white">
    Title
  </h1>
  <p className="text-gray-600 dark:text-plas-gray-400">
    Description
  </p>
</div>
```

### Method 2: Programmatic Access

```tsx
import { useTheme } from '../contexts/ThemeContext'

function MyComponent() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}
```

## Recommended Color Patterns

### Backgrounds

```tsx
// Page background
className="bg-white dark:bg-plas-darker"

// Card background
className="bg-gray-50 dark:bg-plas-dark"

// Elevated card
className="bg-white dark:bg-plas-darkGreen"

// Input background
className="bg-gray-100 dark:bg-plas-gray-800"
```

### Text

```tsx
// Headings
className="text-gray-900 dark:text-plas-white"

// Body text
className="text-gray-700 dark:text-plas-gray-200"

// Muted text
className="text-gray-500 dark:text-plas-gray-400"

// Link text
className="text-blue-600 dark:text-plas-green-400"
```

### Borders

```tsx
// Standard border
className="border-gray-200 dark:border-plas-gray-700"

// Subtle border
className="border-gray-100 dark:border-plas-gray-800"
```

### Buttons

```tsx
// Primary button (green) - works in both modes
className="bg-plas-green-500 hover:bg-plas-green-600 text-white"

// Secondary button
className="bg-gray-200 dark:bg-plas-gray-700 text-gray-900 dark:text-plas-white hover:bg-gray-300 dark:hover:bg-plas-gray-600"

// Outline button
className="border border-gray-300 dark:border-plas-gray-700 text-gray-700 dark:text-plas-gray-200"
```

### Shadows

```tsx
// Card shadow
className="shadow-lg dark:shadow-dark"

// Green glow
className="shadow-green dark:shadow-glow-green"

// Orange glow
className="shadow-orange dark:shadow-glow-orange"
```

## Example Component Conversion

### Before (Dark Mode Only)

```tsx
export function ProductCard({ product }) {
  return (
    <div className="bg-plas-dark border border-plas-gray-700">
      <h3 className="text-plas-white">{product.name}</h3>
      <p className="text-plas-gray-400">{product.description}</p>
      <button className="bg-plas-gray-700 text-plas-gray-200">
        View Details
      </button>
    </div>
  )
}
```

### After (Both Modes)

```tsx
export function ProductCard({ product }) {
  return (
    <div className="bg-white dark:bg-plas-dark border border-gray-200 dark:border-plas-gray-700">
      <h3 className="text-gray-900 dark:text-plas-white">{product.name}</h3>
      <p className="text-gray-600 dark:text-plas-gray-400">{product.description}</p>
      <button className="bg-gray-100 dark:bg-plas-gray-700 text-gray-800 dark:text-plas-gray-200">
        View Details
      </button>
    </div>
  )
}
```

## Testing Both Modes

### Manual Testing

1. Open the application
2. Click the theme toggle button in the header (sun/moon icon)
3. Verify colors change appropriately
4. Refresh the page - theme should persist
5. Check localStorage in DevTools - should see `theme: "light"` or `theme: "dark"`

### Playwright Testing

The theme toggle tests are in `tests/e2e/theme-toggle.spec.ts`:

```bash
# Run theme tests
npx playwright test theme-toggle

# Run in UI mode
npx playwright test theme-toggle --ui
```

### Testing Checklist

- [ ] Background colors invert appropriately
- [ ] Text is readable in both modes
- [ ] Borders are visible in both modes
- [ ] Shadows look good in both modes
- [ ] Images/icons work in both modes
- [ ] Interactive states (hover, active) work in both modes
- [ ] Theme persists after refresh
- [ ] Theme preference saves to localStorage
- [ ] Sun icon shows in dark mode
- [ ] Moon icon shows in light mode

## Common Patterns

### Hero Sections

```tsx
<section className="bg-gradient-to-r from-gray-50 to-white dark:from-plas-darker dark:to-plas-dark">
  <h1 className="text-gray-900 dark:text-plas-white">Hero Title</h1>
</section>
```

### Navigation

```tsx
<nav className="bg-white/95 dark:bg-plas-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-plas-gray-700">
  <a className="text-gray-700 dark:text-plas-gray-200 hover:text-gray-900 dark:hover:text-white">
    Link
  </a>
</nav>
```

### Forms

```tsx
<input className="
  bg-gray-50 dark:bg-plas-gray-800
  border border-gray-300 dark:border-plas-gray-700
  text-gray-900 dark:text-white
  placeholder-gray-500 dark:placeholder-plas-gray-400
  focus:ring-blue-500 dark:focus:ring-plas-green-500
" />
```

### Cards

```tsx
<div className="
  bg-white dark:bg-plas-dark
  border border-gray-200 dark:border-plas-gray-700
  shadow-md dark:shadow-dark
  hover:shadow-lg dark:hover:shadow-dark-lg
  transition-shadow
">
  {/* Card content */}
</div>
```

## Best Practices

1. **Always provide both modes** - Don't leave any component dark-only
2. **Test contrast** - Ensure WCAG AA compliance in both modes
3. **Use semantic colors** - `text-gray-900 dark:text-white` not `text-black dark:text-white`
4. **Maintain brand colors** - PlasRubber green (#2DB55D) and orange (#F57C00) work in both modes
5. **Consider images** - Some images may need different versions for each mode
6. **Think about shadows** - Light mode needs lighter shadows than dark mode
7. **Test transitions** - Smooth color transitions enhance UX

## Color Reference

### Light Mode Colors
- Background: `white`, `gray-50`, `gray-100`
- Text: `gray-900`, `gray-700`, `gray-600`
- Borders: `gray-200`, `gray-300`
- Muted: `gray-400`, `gray-500`

### Dark Mode Colors
- Background: `plas-darker`, `plas-dark`, `plas-darkGreen`
- Text: `plas-white`, `plas-gray-200`, `plas-gray-300`
- Borders: `plas-gray-700`, `plas-gray-800`
- Muted: `plas-gray-400`, `plas-gray-500`

### Brand Colors (Both Modes)
- Green: `plas-green-500` (primary), `plas-green-400` (hover)
- Orange: `plas-orange-500` (accent), `plas-orange-400` (hover)

## Troubleshooting

### Theme not changing?
1. Check if `ThemeProvider` wraps your app
2. Verify `darkMode: 'class'` in tailwind.config.js
3. Check browser console for errors
4. Clear localStorage and try again

### Colors not updating?
1. Make sure you're using `dark:` prefix for dark mode classes
2. Verify the class is applied to the `<html>` element
3. Check CSS specificity - may need `!important` in rare cases

### localStorage not persisting?
1. Check browser privacy settings
2. Verify localStorage is available (not in incognito)
3. Check ThemeContext useEffect dependencies

## Future Enhancements

Potential improvements:
- [ ] System preference change detection (auto-update)
- [ ] Custom theme colors
- [ ] Theme transition animations
- [ ] Per-component theme overrides
- [ ] High contrast mode
- [ ] Theme preview
