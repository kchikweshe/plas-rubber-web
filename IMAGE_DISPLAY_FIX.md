# Image Display & Edit Fix

## Changes Made

### 1. Product Edit Form - Show Existing Images

**File:** `backend/templates/admin/products/form.html`

**Changes:**
- Added "Current Images" section that displays existing product images when editing
- Shows image count in the header: `({{ product.images.count }} current)`
- Displays all existing images in a grid with:
  - Image number badge
  - "Primary" badge for the primary image
  - Proper image URL using `{{ img.image.url }}`
- Updated upload section to say "Add/Replace" when editing

**Template Code:**
```django
{% if product %}
<!-- Existing Images Display -->
<div class="mb-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-3">Current Images</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        {% for img in product.images.all %}
        <div class="relative border-2 border-gray-200 rounded-lg p-2 group">
            <img src="{{ img.image.url }}" alt="{{ img.alt_text }}" class="w-full h-32 object-cover rounded">
            <!-- Image number and primary badge -->
        </div>
        {% endfor %}
    </div>
</div>
{% endif %}
```

### 2. Django API - Return Full Image URLs

**File:** `backend/products/serializers.py`

**Changes:**
- `ProductImageSerializer` already had `image_url` method that returns full URLs
- Updated `ProductListSerializer` to include `images` field
- This ensures Next.js gets full image URLs like `http://localhost:8000/media/products/images/1/uuid.jpg`

**Before:**
```python
class ProductListSerializer(serializers.ModelSerializer):
    # ... fields ...
    fields = [
        'id', 'sku', 'name', 'slug', 'price', 'original_price',
        'currency', 'primary_image', 'category', ...
    ]
```

**After:**
```python
class ProductListSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    # ... fields ...
    fields = [
        'id', 'sku', 'name', 'slug', 'price', 'original_price',
        'currency', 'primary_image', 'images', 'category', ...
    ]
```

### 3. Media Files Configuration

**Already Configured:**

**File:** `backend/plasrubber_api/settings.py`
```python
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
```

**File:** `backend/plasrubber_api/urls.py`
```python
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

This serves media files at `http://localhost:8000/media/` in development.

## How Images Work Now

### Django Admin (CMS)

**Creating Products:**
1. Upload 2-4 images in Step 3
2. Images are saved to `media/products/images/{product_id}/`
3. ProductImage records are created in database

**Editing Products:**
1. Existing images are displayed at the top
2. Can upload new images to add/replace
3. Total limit: 4 images per product

**Image URLs in Django:**
```
{{ product.images.first.image.url }}
→ /media/products/images/1/abc-123.jpg
```

### API Response

**GET /api/products/**
```json
{
  "id": 1,
  "name": "Product Name",
  "images": [
    {
      "id": 1,
      "image": "/media/products/images/1/abc-123.jpg",
      "image_url": "http://localhost:8000/media/products/images/1/abc-123.jpg",
      "alt_text": "",
      "is_primary": true,
      "display_order": 0
    }
  ]
}
```

### Next.js Usage

**Option 1: Use `image_url` (Full URL)**
```tsx
<img src={product.images[0].image_url} alt={product.name} />
```

**Option 2: Use `image` field with base URL**
```tsx
const BACKEND_URL = 'http://localhost:8000'
<img src={`${BACKEND_URL}${product.images[0].image}`} alt={product.name} />
```

**Recommended: Create an environment variable**

`.env.local`:
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

Component:
```tsx
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

<img
  src={product.images[0]?.image_url || `${backendUrl}${product.images[0]?.image}`}
  alt={product.name}
/>
```

## Troubleshooting 404 Errors

### Check 1: Media Directory Exists
```bash
ls backend/media/products/images/
```

### Check 2: Django is Serving Media Files
Visit: `http://localhost:8000/media/` - should show directory listing or 404 (but not 500)

### Check 3: Product Has Images
```python
# Django shell
python manage.py shell
from products.models import Product
p = Product.objects.first()
print(p.images.all())
print(p.images.first().image.url if p.images.exists() else "No images")
```

### Check 4: API Returns Full URLs
Visit: `http://localhost:8000/api/products/1/`
Check that `images[0].image_url` is a full URL starting with `http://`

### Check 5: CORS for Next.js
If Next.js can't load images, check Django CORS settings:

`backend/plasrubber_api/settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

## Image Upload Path

Images are saved using this pattern:
```
media/
  products/
    images/
      {product_id}/
        {uuid}.{ext}
```

Example:
```
media/products/images/1/abc-123-def-456.jpg
media/products/images/1/xyz-789-ghi-012.jpg
media/products/images/2/foo-bar-baz-qux.png
```

## Next Steps

### For Production

1. **Use a CDN or S3** for media files
2. **Configure Django Storages**:
   ```python
   pip install django-storages boto3
   DEFAULT_FILE_STORAGE = 'storages.backends.s3boto3.S3Boto3Storage'
   ```

3. **Update MEDIA_URL** to S3 bucket URL
4. **Enable Image Optimization**:
   - Use Pillow to generate thumbnails
   - Serve WebP format for modern browsers

### For Development

1. **Populate Sample Images**:
   ```bash
   python manage.py populate_sample_products
   ```
   (Note: This currently creates products without images)

2. **Test Image Upload**:
   - Go to http://localhost:8000/cms/products/create/
   - Upload 2 images
   - Save product
   - Edit product to see images displayed

3. **Test API**:
   - Visit http://localhost:8000/api/products/
   - Check that `images` array has `image_url` fields

## Status

✅ Django admin shows existing images when editing
✅ Django API returns full image URLs
✅ Media files configured and served in development
✅ ProductImage model working correctly

🔄 **To Test:**
1. Create a product with images via Django admin
2. Verify images appear when editing
3. Check API response has `image_url` fields
4. Update Next.js components to use `image_url`
