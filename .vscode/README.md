# VS Code Debugging Setup

This project is configured for full-stack debugging with VS Code. You can debug both Django (backend) and Next.js (frontend) simultaneously.

## Prerequisites

### Python Debugging (Backend)
1. Install the Python extension for VS Code:
   - Extension ID: `ms-python.python`
   - Extension ID: `ms-python.debugpy`

2. Ensure you have a Python virtual environment activated:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

### Node.js Debugging (Frontend)
1. Install Node.js (v18 or higher)
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Available Debug Configurations

### 1. Django: Backend Server
Runs the Django development server with debugging enabled.
- **Port**: 8000
- **URL**: http://localhost:8000
- **Breakpoints**: Works in all Python files
- **Hot Reload**: Enabled (server restarts on code changes)

**To use:**
1. Open the Run and Debug panel (Ctrl+Shift+D / Cmd+Shift+D)
2. Select "Django: Backend Server" from the dropdown
3. Press F5 or click the green play button
4. Set breakpoints by clicking left of line numbers in Python files
5. The debugger will pause when breakpoints are hit

### 2. Next.js: Frontend Dev Server
Runs the Next.js development server with debugging enabled.
- **Port**: 3000
- **URL**: http://localhost:3000
- **Breakpoints**: Works in all TypeScript/JavaScript files
- **Hot Reload**: Enabled (Fast Refresh)

**To use:**
1. Open the Run and Debug panel
2. Select "Next.js: Frontend Dev Server"
3. Press F5
4. Set breakpoints in .tsx, .ts, .jsx, .js files
5. The debugger will pause when breakpoints are hit

### 3. Next.js: Chrome Debug
Attaches Chrome DevTools for frontend debugging in the browser.
- Opens Chrome with debugging enabled
- Allows DOM inspection, network monitoring, etc.
- Works alongside the Next.js dev server

**To use:**
1. First start "Next.js: Frontend Dev Server"
2. Then select "Next.js: Chrome Debug"
3. Press F5 to open Chrome
4. Set breakpoints in VS Code or Chrome DevTools

### 4. Full Stack: Django + Next.js (RECOMMENDED)
Runs both backend and frontend servers simultaneously.
- **Most convenient for full-stack development**
- Starts both servers in parallel
- Stop all with one click

**To use:**
1. Open the Run and Debug panel
2. Select "Full Stack: Django + Next.js"
3. Press F5
4. Both servers will start in separate terminals
5. Set breakpoints in both Python and TypeScript files
6. Visit http://localhost:3000 to access the app

### 5. Full Stack + Browser Debug
Same as above, but also opens Chrome with debugging.
- Best for full debugging experience
- Three processes: Django, Next.js, Chrome

## How to Debug

### Setting Breakpoints
1. Click in the gutter (left of line numbers) to set a breakpoint
2. Red dot appears = breakpoint active
3. Code execution pauses when breakpoint is hit

### Debug Controls
When paused at a breakpoint:
- **Continue (F5)**: Resume execution
- **Step Over (F10)**: Execute current line, don't enter functions
- **Step Into (F11)**: Enter function calls
- **Step Out (Shift+F11)**: Exit current function
- **Restart (Ctrl+Shift+F5)**: Restart debugger
- **Stop (Shift+F5)**: Stop debugging

### Inspecting Variables
When paused:
- **Variables panel**: Shows all variables in current scope
- **Watch panel**: Add expressions to monitor
- **Call Stack**: See function call hierarchy
- **Debug Console**: Execute code in current context

### Backend (Django) Debugging Examples

**Example 1: Debug a view**
```python
# backend/products/views.py
from products.models import Product

def product_list(request):
    products = Product.objects.all()  # ← Set breakpoint here
    # When hit, inspect 'products' in Variables panel
    return render(request, 'products.html', {'products': products})
```

**Example 2: Debug API endpoint**
```python
# backend/products/api.py
@api_view(['GET'])
def get_product(request, product_id):
    try:
        product = Product.objects.get(id=product_id)  # ← Set breakpoint
        # Inspect 'product' object
        serializer = ProductSerializer(product)  # ← Set another breakpoint
        # Check serializer.data
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response(status=404)
```

### Frontend (Next.js) Debugging Examples

**Example 1: Debug React component**
```tsx
// frontend/src/app/products/page.tsx
'use client'
import { useState, useEffect } from 'react'

export default function ProductsPage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch('/api/products')  // ← Set breakpoint
      const data = await response.json()  // ← Set breakpoint
      setProducts(data)  // ← Inspect 'data'
    }
    fetchProducts()
  }, [])

  return (
    <div>
      {products.map(product => (  // ← Set breakpoint here
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  )
}
```

**Example 2: Debug custom hook**
```tsx
// frontend/src/hooks/useProducts.ts
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())  // ← Set breakpoint
      .then(data => {
        setProducts(data)  // ← Inspect 'data'
        setLoading(false)
      })
  }, [])

  return { products, loading }  // ← Set breakpoint to check return value
}
```

## Debugging API Calls (Full Stack)

When debugging API calls between frontend and backend:

1. **Start Full Stack debugger**
2. **Set breakpoint in frontend** where API call is made:
   ```tsx
   const response = await fetch('http://localhost:8000/api/products')  // ← Breakpoint
   ```
3. **Set breakpoint in backend** in the corresponding view:
   ```python
   def product_list(request):  # ← Breakpoint
       products = Product.objects.all()
   ```
4. **Execute the API call** in the browser
5. **Frontend breakpoint hits first** - inspect request
6. **Step through** (F5) to continue
7. **Backend breakpoint hits** - inspect Django request object
8. **Step through backend** to see response building
9. **Frontend resumes** - inspect response data

## Debugging Tips

### Backend (Django)
- **Print statements**: Use `print()` for quick debugging, but remove before commit
- **Django Debug Toolbar**: Install for database query inspection
- **Logging**: Use `logger.debug()` for permanent debug code
- **Request object**: Inspect `request.GET`, `request.POST`, `request.FILES`
- **QuerySets**: Check `.query` property to see SQL: `print(products.query)`

### Frontend (Next.js)
- **Console logs**: `console.log()`, `console.table()`, `console.dir()`
- **DevPanel**: Use the custom DevPanel component to display state (see DEVPANEL_USAGE.md)
- **React DevTools**: Install browser extension for component inspection
- **Network tab**: Monitor API calls in Chrome DevTools
- **Breakpoints in browser**: Can also set breakpoints in Chrome DevTools

## Common Issues

### Backend not starting
- **Check Python version**: `python --version` (should be 3.8+)
- **Virtual environment**: Ensure it's activated
- **Port already in use**: Kill process on port 8000: `lsof -ti:8000 | xargs kill -9`
- **Missing dependencies**: Run `pip install -r requirements.txt`

### Frontend not starting
- **Check Node version**: `node --version` (should be 18+)
- **Clear cache**: Delete `.next` folder and `node_modules/.cache`
- **Reinstall deps**: Delete `node_modules` and run `npm install`
- **Port already in use**: Kill process on port 3000

### Breakpoints not working
- **Backend**: Ensure `debugpy` is installed: `pip install debugpy`
- **Frontend**: Check source maps are enabled in `next.config.js`
- **Both**: Try restarting the debugger
- **Red vs Gray dot**: Gray = source map issue, red = active breakpoint

### Can't connect to Django from Next.js
- **CORS**: Check Django CORS settings allow `http://localhost:3000`
- **URL**: Use full URL: `http://localhost:8000/api/...`
- **Django running**: Verify Django server is running on port 8000

## Performance Tips

- **Disable breakpoints**: Right-click → Disable Breakpoint (instead of removing)
- **Conditional breakpoints**: Right-click → Add Conditional Breakpoint
- **Logpoints**: Right-click → Add Logpoint (logs without stopping)
- **Disable hot reload**: Set `WATCHPACK_POLLING=false` if CPU usage is high

## Using DevPanel Instead of Console Logs

Instead of cluttering your console with logs, use the DevPanel component:

```tsx
'use client'
import { useDevPanel } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

export default function MyPage() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(null)

  // Instead of: console.log('count:', count, 'data:', data)
  // Use DevPanel:
  const devState = useDevPanel({ count, data })

  return (
    <div>
      {/* Your component */}
      <DevPanel state={devState} label="MyPage" />
    </div>
  )
}
```

See `DEVPANEL_USAGE.md` for complete guide.

## Keyboard Shortcuts

- **F5**: Start/Continue debugging
- **Shift+F5**: Stop debugging
- **Ctrl+Shift+F5**: Restart debugging
- **F9**: Toggle breakpoint
- **F10**: Step over
- **F11**: Step into
- **Shift+F11**: Step out
- **Ctrl+Shift+D**: Open debug panel

## Resources

- [VS Code Debugging Guide](https://code.visualstudio.com/docs/editor/debugging)
- [Python Debugging in VS Code](https://code.visualstudio.com/docs/python/debugging)
- [JavaScript Debugging in VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)
- [Django Debugging](https://docs.djangoproject.com/en/stable/topics/logging/)
- [Next.js Debugging](https://nextjs.org/docs/advanced-features/debugging)
