# Python 3.12 Downgrade Guide

## Why Downgrade?

Python 3.12 is the latest officially supported version for Django 5.1.x. This ensures full compatibility without needing compatibility patches.

## Installation Steps

### Option 1: Direct Installation (Recommended)

1. **Download Python 3.12.8**
   - Visit: https://www.python.org/downloads/release/python-3128/
   - Download: "Windows installer (64-bit)"

2. **Install Python 3.12.8**
   - Run the installer
   - ✅ Check "Add Python 3.12 to PATH"
   - Click "Install Now"

3. **Verify Installation**
   ```bash
   python --version
   # Should show: Python 3.12.8
   ```

### Option 2: Using Virtual Environment

If you want to keep Python 3.14 for other projects:

```bash
# Install Python 3.12 alongside 3.14
# Then create a virtual environment

# Navigate to project
cd C:\Users\kombo\Documents\GitHub\plas-rubber\backend

# Create virtual environment with Python 3.12
py -3.12 -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

## After Switching to Python 3.12

The Python 3.14 compatibility patch will automatically disable itself. You can optionally remove these files:

- `backend/plasrubber_api/patch_django.py`
- `backend/PYTHON_314_FIX.md`

And revert changes to:
- `backend/manage.py` (remove patch import)
- `backend/plasrubber_api/wsgi.py` (remove patch import)

## Quick Start After Downgrade

```bash
cd backend
python manage.py runserver
```

The server will run without any compatibility patches at http://localhost:8000
