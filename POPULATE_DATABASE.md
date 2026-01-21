# Populate Database with Sample Products

This guide shows you how to populate your database with 20 sample products for testing.

## Quick Start

```bash
cd backend
python manage.py populate_sample_products
```

## What Gets Created

The command creates:

### Brands (5)
- PlastiCorp
- RubberTech
- IndustrialPro
- FlexiPlast
- DuraSeal

### Materials (7)
- PVC (Polyvinyl Chloride)
- Natural Rubber
- EPDM (Ethylene Propylene Diene Monomer)
- Silicone
- Neoprene
- Polyethylene (PE)
- Polypropylene (PP)

### Category Hierarchy

**Main Category:** Plastic & Rubber

**SubCategories & Categories:**
- **Pipes**
  - PVC Pipes
  - Rubber Hoses
- **Sheets**
  - PVC Sheets
  - Rubber Mats
- **Seals & Gaskets**
  - O-Rings
  - Gaskets
- **Belts**
  - Conveyor Belts
  - V-Belts

### Products (20)

Sample products include:
1. Industrial PVC Pipe 2-inch ($45.99, was $59.99)
2. Flexible Rubber Hose 1-inch ($29.99)
3. Clear PVC Sheet 4x8 ft ($89.99, was $109.99)
4. Anti-Slip Rubber Mat ($39.99)
5. Silicone O-Ring Set ($24.99)
6. EPDM Rubber Gasket ($12.99)
7. Heavy-Duty Conveyor Belt 36-inch ($299.99, was $349.99)
8. V-Belt for Industrial Machinery ($34.99)
9. PVC Pipe 4-inch Schedule 40 ($65.99)
10. Hydraulic Rubber Hose 3/4-inch ($54.99, was $69.99)
...and 10 more

Each product includes:
- Unique SKU (PROD-0001 to PROD-0020)
- Name and detailed description
- Price (some with original_price for sales)
- Stock quantity (random 15-500)
- Stock status (in_stock, low_stock, or out_of_stock)
- Random flags (is_featured, is_new, is_bestseller, is_on_sale)
- Associated brand
- One or more materials
- Category assignment

## Command Options

### Populate with fresh data
```bash
python manage.py populate_sample_products
```

### Clear existing data first, then populate
```bash
python manage.py populate_sample_products --clear
```

**⚠️ Warning:** The `--clear` option will delete ALL existing:
- Products
- Product Images
- Categories
- SubCategories
- MainCategories
- Brands
- Materials

Use with caution!

## Verify the Data

### Django Admin
1. Start the server: `python manage.py runserver`
2. Visit: http://localhost:8000/admin
3. Login with your superuser credentials
4. Navigate to Products section

### API Endpoint
```bash
curl http://localhost:8000/api/products/
```

### Django Shell
```bash
python manage.py shell
```

```python
from products.models import Product, Brand, Material, Category

# Check counts
print(f"Products: {Product.objects.count()}")
print(f"Brands: {Brand.objects.count()}")
print(f"Materials: {Material.objects.count()}")
print(f"Categories: {Category.objects.count()}")

# List all products
for product in Product.objects.all():
    print(f"{product.sku}: {product.name} - ${product.price}")

# Featured products
featured = Product.objects.filter(is_featured=True)
print(f"\nFeatured products: {featured.count()}")

# Products on sale
on_sale = Product.objects.filter(is_on_sale=True)
print(f"Products on sale: {on_sale.count()}")
```

## Frontend Display

After populating, the products should appear in:

1. **Homepage** - http://localhost:3000
   - Featured products section
   - New arrivals section

2. **Products Page** - http://localhost:3000/products
   - All products grid
   - Filterable by category

3. **Admin CMS** - http://localhost:8000/cms/products/
   - Product management interface

## Troubleshooting

### Command not found
```bash
# Make sure you're in the backend directory
cd backend

# Ensure virtual environment is activated
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
```

### Database errors
```bash
# Run migrations first
python manage.py migrate

# If issues persist, reset the database
python manage.py flush
python manage.py migrate
python manage.py createsuperuser
python manage.py populate_sample_products
```

### Import errors
```bash
# Ensure all dependencies are installed
pip install -r requirements.txt
```

## Re-populate Data

To refresh sample data:

```bash
# Clear and repopulate
python manage.py populate_sample_products --clear

# Or manually delete via admin then repopulate
python manage.py populate_sample_products
```

## Customizing Sample Data

To modify the sample data, edit:
```
backend/products/management/commands/populate_sample_products.py
```

You can customize:
- Number of products
- Product names and descriptions
- Price ranges
- Stock quantities
- Category structure
- Brand and material lists

## Production Use

**⚠️ Important:** This command is for **development/testing only**.

Do NOT use in production:
- Sample data is fictional
- No real product images
- Random data generation
- Not suitable for live environments

For production data:
- Import from CSV/Excel
- Use data migration scripts
- Manually enter via admin interface
- Use proper data seeding tools
