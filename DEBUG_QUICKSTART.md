# Debug QuickStart Guide

Get up and running with full-stack debugging in 5 minutes!

## 🚀 Quick Setup

### 1. Install VS Code Extensions

VS Code will prompt you to install recommended extensions. Click "Install All" or install manually:
- Python
- Pylance
- ESLint
- Prettier
- Tailwind CSS IntelliSense

### 2. Setup Backend (Django)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser
```

### 3. Setup Frontend (Next.js)

```bash
cd frontend

# Install dependencies
npm install

# Verify it works
npm run dev
```

## 🎯 Start Debugging

### Option A: Debug Both (Recommended)

1. Press `Ctrl+Shift+D` (or `Cmd+Shift+D` on Mac) to open Debug panel
2. Select **"Full Stack: Django + Next.js"** from dropdown
3. Press `F5` or click the green play button
4. Wait for both servers to start
5. Open http://localhost:3000 in your browser

### Option B: Debug Individually

**Backend only:**
- Select "Django: Backend Server"
- Press F5
- Visit http://localhost:8000

**Frontend only:**
- Select "Next.js: Frontend Dev Server"
- Press F5
- Visit http://localhost:3000

## 🐛 Setting Your First Breakpoint

### Backend Example

1. Open `backend/products/views.py`
2. Click left of line number to add red dot (breakpoint)
3. Visit the URL in browser that triggers that view
4. Code execution pauses at breakpoint
5. Inspect variables in left panel
6. Press F5 to continue

```python
# backend/products/views.py
def product_list(request):
    products = Product.objects.all()  # ← Click here to add breakpoint
    return render(request, 'products.html', {'products': products})
```

### Frontend Example

1. Open `frontend/src/app/page.tsx`
2. Add breakpoint in your component
3. Refresh the page in browser
4. Code execution pauses
5. Inspect variables
6. Press F5 to continue

```tsx
// frontend/src/app/page.tsx
export default function Home() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setData(data))  // ← Click here to add breakpoint
  }, [])

  return <div>{data?.title}</div>
}
```

## 🎨 Using DevPanel (Instead of Console Logs)

Instead of littering your code with `console.log()`, use the DevPanel:

```tsx
'use client'
import { useDevPanel } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

export default function MyPage() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState(null)

  // Track state
  const devState = useDevPanel({
    count,
    user,
    timestamp: Date.now()
  })

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      {/* DevPanel shows state visually on screen */}
      <DevPanel state={devState} label="MyPage" />
    </div>
  )
}
```

**DevPanel Features:**
- 📌 Draggable and resizable
- 🎨 Syntax-highlighted values
- 🔍 Expandable objects/arrays
- 💾 Remembers position
- 🚀 Auto-hides in production

See `frontend/DEVPANEL_USAGE.md` for complete guide.

## ⚡ Debug Controls

When paused at a breakpoint:

| Key | Action | Description |
|-----|--------|-------------|
| `F5` | Continue | Resume execution |
| `F10` | Step Over | Execute line, don't enter functions |
| `F11` | Step Into | Enter function calls |
| `Shift+F11` | Step Out | Exit current function |
| `Shift+F5` | Stop | Stop debugging |
| `Ctrl+Shift+F5` | Restart | Restart debugger |
| `F9` | Toggle Breakpoint | Add/remove breakpoint |

## 🔍 Inspecting Variables

When execution is paused:

1. **Variables Panel** (left sidebar)
   - Shows all local variables
   - Expand objects/arrays
   - Right-click to "Copy Value"

2. **Watch Panel**
   - Add expressions to monitor
   - Click "+" to add watch
   - Example: `user.name`, `products.length`

3. **Debug Console** (bottom)
   - Type expressions to evaluate
   - Example: `print(products.count())`
   - Example: `console.log(data)`

## 🎯 Common Debugging Scenarios

### Scenario 1: API Call Not Working

**Frontend → Backend flow:**

1. Set breakpoint in frontend where API is called:
```tsx
const response = await fetch('http://localhost:8000/api/products')  // ← Breakpoint
```

2. Set breakpoint in Django view:
```python
def product_list(request):  # ← Breakpoint
    products = Product.objects.all()
```

3. Trigger the API call in browser
4. Frontend pauses → inspect request
5. Continue (F5)
6. Backend pauses → inspect Django request
7. Step through to see response

### Scenario 2: Component Not Rendering

1. Add breakpoint in component's render/return
2. Refresh page
3. Check if component is reached
4. Inspect props and state
5. Step through to find issue

### Scenario 3: Database Query Issues

1. Set breakpoint before query:
```python
products = Product.objects.filter(category='plastic')  # ← Breakpoint
```

2. In debug console, check the SQL:
```python
print(products.query)
```

3. Step through and inspect results

## 🛠️ Troubleshooting

### Servers won't start

```bash
# Backend
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python manage.py runserver

# Frontend
cd frontend
npm run dev
```

### Port already in use

```bash
# Kill process on port 8000 (Django)
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:8000 | xargs kill -9

# Kill process on port 3000 (Next.js)
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Breakpoints not working

1. Check debugger is running (green status bar)
2. Verify file is saved
3. Try restarting debugger
4. For frontend: Clear `.next` folder and restart

### Can't see variables

1. Ensure you're paused at breakpoint (yellow highlight on line)
2. Check Variables panel is open
3. Variables only available in current scope
4. Use Watch panel for specific expressions

## 📚 Learn More

- See `.vscode/README.md` for detailed debugging guide
- See `frontend/DEVPANEL_USAGE.md` for DevPanel examples
- VS Code Debugging: https://code.visualstudio.com/docs/editor/debugging
- Django Debugging: https://docs.djangoproject.com/en/stable/topics/logging/
- Next.js Debugging: https://nextjs.org/docs/advanced-features/debugging

## 🎉 You're Ready!

You now have:
- ✅ Full-stack debugging configured
- ✅ Breakpoints in both Python and TypeScript
- ✅ DevPanel for visual state inspection
- ✅ All the tools you need

Happy debugging! 🐛
