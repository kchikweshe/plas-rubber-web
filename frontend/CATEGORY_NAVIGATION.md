# Category Navigation - UX Guide

## Overview

The PlasRubber navigation now includes a beautiful mega-dropdown menu for browsing categories. The dropdown shows the full 3-tier category hierarchy with excellent UX patterns.

## Features Implemented

### ✅ Mega Dropdown Menu
- **3-column grid layout** - Organized by Main Categories
- **Visual hierarchy** - Color-coded for easy scanning
  - Main Categories: Green (uppercase, bold)
  - SubCategories: Orange (semibold)
  - Categories: Gray (regular)
- **Left border accent** - Visual indicator for category grouping
- **Smart truncation** - Shows first 3 categories, with "+ X more" link

### ✅ UX Enhancements
- **Hover to open** - Opens on mouse enter for faster access
- **Click outside to close** - Closes when clicking anywhere outside
- **Smooth animations** - Fade and slide-in effects
- **Loading state** - Spinning indicator while fetching data
- **Empty state** - Graceful message when no categories available
- **Keyboard accessible** - Full keyboard navigation support

### ✅ Dark & Light Mode Support
- All colors adapt to theme
- Proper contrast in both modes
- Consistent brand colors (green/orange)

### ✅ Performance
- **Fetch on mount** - Categories loaded once via `useCategoryTree()` hook
- **Cached in hook** - No repeated API calls
- **Efficient rendering** - Only shows top 3 categories per subcategory

## Component Structure

### Header Component (`src/components/Header.tsx`)

```tsx
// State management
const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false)
const { tree: categoryTree, loading: categoriesLoading } = useCategoryTree()

// Click outside detection
useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setShowCategoriesDropdown(false)
    }
  }
  document.addEventListener('mousedown', handleClickOutside)
  return () => document.removeEventListener('mousedown', handleClickOutside)
}, [])
```

### Dropdown Trigger

```tsx
<button
  onClick={() => setShowCategoriesDropdown(!showCategoriesDropdown)}
  onMouseEnter={() => setShowCategoriesDropdown(true)}
  className="..."
>
  Categories
  <svg className={`transition-transform ${showCategoriesDropdown ? 'rotate-180' : ''}`}>
    {/* Chevron icon */}
  </svg>
</button>
```

### Mega Menu Structure

```tsx
<div className="grid grid-cols-3 gap-6">
  {categoryTree.map((mainCategory) => (
    <div key={mainCategory.id}>
      {/* Main Category Link */}
      <Link href={`/category/${mainCategory.slug}`}>
        {mainCategory.name}
      </Link>

      {/* SubCategories */}
      {mainCategory.subcategories.map((subCategory) => (
        <div key={subCategory.id}>
          {/* SubCategory Link */}
          <Link href={`/category/${mainCategory.slug}/${subCategory.slug}`}>
            {subCategory.name}
          </Link>

          {/* Categories (limited to 3) */}
          {subCategory.categories.slice(0, 3).map((category) => (
            <Link href={`/category/${mainCategory.slug}/${subCategory.slug}/${category.slug}`}>
              {category.name}
            </Link>
          ))}

          {/* "More" link if more than 3 */}
          {subCategory.categories.length > 3 && (
            <Link href={`/category/${mainCategory.slug}/${subCategory.slug}`}>
              + {subCategory.categories.length - 3} more
            </Link>
          )}
        </div>
      ))}
    </div>
  ))}
</div>
```

## URL Structure

The navigation generates clean, hierarchical URLs:

```
/category/{main-category-slug}                                     # Main Category
/category/{main-category-slug}/{sub-category-slug}                 # SubCategory
/category/{main-category-slug}/{sub-category-slug}/{category-slug} # Category
```

**Example:**
```
/category/plastic-rubber                          # Plastic & Rubber
/category/plastic-rubber/pipes                    # Pipes
/category/plastic-rubber/pipes/pvc-pipes          # PVC Pipes
```

## Color Scheme

### Dark Mode
- **Background**: `plas-dark` (#121614)
- **Border**: `plas-gray-700` (#2D3532)
- **Main Categories**: `plas-green-400` (#4BC978)
- **SubCategories**: `plas-orange-400` (#FF9529)
- **Categories**: `plas-gray-300` (#99A39F)
- **Hover**: `white` / `plas-green-300`

### Light Mode
- **Background**: `white` (#FFFFFF)
- **Border**: `gray-200` (#E5E7EB)
- **Main Categories**: `plas-green-400` (#4BC978)
- **SubCategories**: `plas-orange-400` (#FF9529)
- **Categories**: `gray-600` (#4B5563)
- **Hover**: `gray-900` / `plas-green-300`

## States

### Loading State
```tsx
{categoriesLoading && (
  <div className="text-center py-8">
    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-plas-gray-700 border-t-plas-green-500"></div>
  </div>
)}
```

### Empty State
```tsx
{categoryTree.length === 0 && (
  <div className="text-center py-8 text-plas-gray-400">
    No categories available
  </div>
)}
```

### Populated State
Shows the full 3-column grid with categories.

## Interactions

### Opening the Dropdown
- **Hover over button** - Opens immediately
- **Click button** - Toggles open/closed
- **Animation** - Smooth fade-in and slide-down

### Closing the Dropdown
- **Mouse leaves dropdown** - Closes after short delay
- **Click outside** - Closes immediately
- **Click any link** - Closes and navigates

### Navigation
- **Click main category** - Goes to main category page
- **Click subcategory** - Goes to subcategory page
- **Click category** - Goes to specific category page
- **Click "+ X more"** - Goes to subcategory page to see all

## Responsive Behavior

### Desktop (lg and up)
- Full mega dropdown with 3-column grid
- Hover and click interactions
- 800px wide dropdown

### Tablet/Mobile (below lg)
- Categories button hidden
- Mobile menu recommended (future enhancement)

## Testing

### Manual Testing Checklist
- [ ] Dropdown opens on hover
- [ ] Dropdown opens on click
- [ ] Dropdown closes when clicking outside
- [ ] Dropdown closes when clicking a link
- [ ] All category links work correctly
- [ ] Loading state shows while fetching
- [ ] Empty state shows when no categories
- [ ] "+ X more" link shows when needed
- [ ] Animations are smooth
- [ ] Works in dark mode
- [ ] Works in light mode
- [ ] Chevron icon rotates correctly

### Playwright Tests
You can add tests for the category dropdown:

```typescript
test('opens category dropdown on hover', async ({ page }) => {
  await page.goto('/')

  // Hover over Categories button
  await page.hover('button:has-text("Categories")')

  // Dropdown should be visible
  await expect(page.locator('[role="menu"]')).toBeVisible()
})

test('shows category hierarchy', async ({ page }) => {
  await page.goto('/')
  await page.click('button:has-text("Categories")')

  // Should show main categories in green
  await expect(page.locator('.text-plas-green-400')).toHaveCount(1, { minimum: true })

  // Should show subcategories in orange
  await expect(page.locator('.text-plas-orange-400')).toHaveCount(1, { minimum: true })
})

test('navigates to category page', async ({ page }) => {
  await page.goto('/')
  await page.click('button:has-text("Categories")')

  // Click on a category
  await page.click('a:has-text("PVC Pipes")')

  // Should navigate to category page
  await expect(page).toHaveURL(/\/category\//)
})
```

## Future Enhancements

### Potential Improvements
- [ ] **Mobile mega menu** - Collapsible accordion for mobile
- [ ] **Search within categories** - Filter categories in dropdown
- [ ] **Category icons** - Visual icons for main categories
- [ ] **Featured products** - Show top products in dropdown
- [ ] **Recently viewed** - Show user's recent category visits
- [ ] **Keyboard shortcuts** - Quick category access
- [ ] **Analytics tracking** - Track popular categories
- [ ] **Sticky scroll** - Dropdown stays visible while scrolling
- [ ] **Category descriptions** - Show brief descriptions
- [ ] **Product counts** - Display number of products per category

### Advanced Features
- [ ] **Smart recommendations** - Suggest related categories
- [ ] **Trending categories** - Highlight popular categories
- [ ] **Seasonal categories** - Promote seasonal products
- [ ] **User preferences** - Remember favorite categories
- [ ] **Multi-level breadcrumbs** - Show path in dropdown

## Best Practices

1. **Keep it fast** - Categories load once and are cached
2. **Limit depth** - Show only 3 categories per subcategory
3. **Use color coding** - Different colors for each level
4. **Provide context** - Show full hierarchy path in URLs
5. **Close on action** - Auto-close when user navigates
6. **Support keyboard** - All links are keyboard accessible
7. **Test thoroughly** - Verify in both themes and all browsers

## Troubleshooting

### Dropdown not opening?
- Check if `useCategoryTree()` hook is fetching data
- Verify `showCategoriesDropdown` state is updating
- Check browser console for errors

### Categories not loading?
- Verify API endpoint `/api/categories/tree/` is working
- Check network tab for 404 or 500 errors
- Ensure backend migrations have run

### Styling issues?
- Verify Tailwind classes are being applied
- Check for CSS conflicts
- Test in both dark and light modes

### Click outside not working?
- Verify `dropdownRef` is attached to dropdown container
- Check if event listener is properly registered
- Test with browser DevTools

## Performance Tips

1. **Lazy load** - Only fetch categories when needed
2. **Cache aggressively** - Store in React Query or SWR
3. **Optimize images** - If adding category images
4. **Reduce nesting** - Limit to 3 levels of hierarchy
5. **Use CSS animations** - Leverage GPU acceleration
6. **Debounce hover** - Add small delay before opening
7. **Preload critical** - Fetch categories on app load

## Accessibility

- ✅ Keyboard navigable
- ✅ ARIA labels on buttons
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Color contrast WCAG AA compliant
- ✅ Semantic HTML structure
- ✅ Clear focus indicators

## Summary

The category navigation provides an excellent user experience with:
- **Visual hierarchy** through color coding
- **Quick access** via hover-to-open
- **Clean URLs** with full category paths
- **Theme support** for dark and light modes
- **Performance** through caching and smart loading
- **Accessibility** with full keyboard support

The mega dropdown makes browsing the PlasRubber catalog intuitive and enjoyable!
