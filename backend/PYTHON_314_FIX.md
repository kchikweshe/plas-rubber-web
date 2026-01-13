# Python 3.14 Compatibility Fix

## Issue
Django 5.1.4 is not officially compatible with Python 3.14.0 yet. The error occurs because Python 3.14 changed how `super()` objects work internally, breaking Django's template context copying mechanism.

**Error**: `'super' object has no attribute 'dicts' and no __dict__ for setting new attributes`

## Solution Applied

A compatibility patch has been added to work around this issue temporarily until Django releases official Python 3.14 support.

### Files Modified:

1. **`plasrubber_api/patch_django.py`** (NEW)
   - Monkey patch that fixes Django's `Context.__copy__()` method
   - Auto-applies for Python 3.14+
   - Can be safely removed when Django adds official support

2. **`manage.py`**
   - Imports and applies the patch before Django initialization
   - Only activates for Python 3.14+

3. **`plasrubber_api/wsgi.py`**
   - Applies patch for WSGI deployments
   - Ensures production compatibility

## Recommended Long-term Solution

**Use Python 3.12** which is the latest officially supported version for Django 5.1.x:
- Python 3.10, 3.11, and 3.12 are officially supported
- Python 3.13 and 3.14 support will come in future Django releases

### How to Switch to Python 3.12:

```bash
# Option 1: Using Windows Python installer
# Download from: https://www.python.org/downloads/release/python-31210/

# Option 2: Using pyenv-win
pyenv install 3.12.10
pyenv local 3.12.10

# Option 3: Using conda
conda create -n plas_rubber python=3.12
conda activate plas_rubber
```

## Current Status

✅ Patch applied successfully
✅ Server running on Python 3.14.0
✅ Admin panel accessible (with patch)
✅ API endpoints functional

## Notes

- This is a temporary workaround
- The patch may need updates as Django evolves
- Monitor Django release notes for official Python 3.14 support
- Consider switching to Python 3.12 for production deployments
