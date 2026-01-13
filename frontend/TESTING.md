# Testing Guide

## Theme Toggle Tests with Playwright

This project uses Playwright for end-to-end testing, including comprehensive tests for the theme toggle functionality.

### Prerequisites

1. Make sure you have Node.js installed
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Tests

#### Start the Development Server

First, start the Next.js development server:

```bash
npm run dev
```

The server should be running on `http://localhost:3000`

#### Run Playwright Tests

In a separate terminal, run the Playwright tests:

```bash
# Run all tests
npx playwright test

# Run theme toggle tests specifically
npx playwright test theme-toggle

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run tests in headed mode (see the browser)
npx playwright test --headed

# Run tests and show the report
npx playwright test --reporter=html
npx playwright show-report
```

### Test Coverage

The theme toggle tests (`tests/theme-toggle.spec.ts`) cover:

1. ✅ Theme toggle button visibility in header
2. ✅ Default dark mode on page load
3. ✅ Sun icon display in dark mode
4. ✅ Toggle to light mode functionality
5. ✅ Toggle back to dark mode functionality
6. ✅ LocalStorage persistence
7. ✅ Background color changes between themes
8. ✅ Button title attribute updates
9. ✅ Icon switching (sun ↔ moon)
10. ✅ Theme persistence across page navigation
11. ✅ Keyboard accessibility (Tab + Enter)

### Debugging Tests

If tests fail, you can:

1. **Run in headed mode** to see what's happening:
   ```bash
   npx playwright test theme-toggle --headed
   ```

2. **Use debug mode**:
   ```bash
   npx playwright test theme-toggle --debug
   ```

3. **Generate trace files** for detailed inspection:
   ```bash
   npx playwright test theme-toggle --trace on
   ```

### Test-Driven Development (TDD)

This feature was built using TDD:

1. ✅ **Tests written first** - All test cases defined before implementation
2. ✅ **Implementation** - ThemeContext, Header updates, Tailwind config
3. ⏳ **Verification** - Run tests to ensure all pass

### Expected Test Results

All 11 tests in the theme toggle suite should pass:

```
✓ should display theme toggle button in header
✓ should start in dark mode by default
✓ should show sun icon in dark mode
✓ should toggle to light mode when clicked
✓ should toggle back to dark mode when clicked again
✓ should persist theme preference in localStorage
✓ should update background colors when theme changes
✓ should update button title attribute based on current theme
✓ should switch icon when toggling theme
✓ should apply theme to all pages when navigating
✓ should be keyboard accessible
```

## Implementation Details

### Theme Context API

- Location: `src/contexts/ThemeContext.tsx`
- Provides `theme` state and `toggleTheme` function
- Persists theme to localStorage
- Applies theme class to `<html>` element

### Tailwind Dark Mode

- Configured in `tailwind.config.js` with `darkMode: 'class'`
- Uses `dark:` and `light:` prefixes for conditional styling

### Components Updated

- `Header.tsx` - Theme toggle button with context integration
- `layout.tsx` - ThemeProvider wrapper for entire app
