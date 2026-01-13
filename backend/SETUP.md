# PlasRubber Django Backend Setup

## Database Setup Complete ✓

The PostgreSQL database `plas_rubber` has been created and all migrations have been applied successfully.

## Database Connection
- **Database**: plas_rubber
- **User**: postgres
- **Password**: postgres
- **Host**: localhost
- **Port**: 5432

## Running the Server

```bash
cd backend
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

## API Endpoints

### Products
- `GET /api/products/` - List all products
- `POST /api/products/` - Create product (requires auth)
- `GET /api/products/{id}/` - Get product detail
- `PUT /api/products/{id}/` - Update product (requires auth)
- `DELETE /api/products/{id}/` - Delete product (requires auth)
- `GET /api/products/featured/` - Get featured products
- `GET /api/products/on_sale/` - Get products on sale
- `GET /api/products/new_arrivals/` - Get new arrival products
- `POST /api/products/{id}/update_stock/` - Update stock (requires auth)
- `GET /api/products/low_stock/` - Get low stock products

### Categories
- `GET /api/categories/` - List all categories
- `GET /api/categories/{id}/` - Get category detail
- `GET /api/categories/tiers/` - Get category hierarchy

### Variants
- `GET /api/variants/` - List all variants
- `GET /api/variants/?product_id={id}` - Get variants for a product
- `POST /api/variants/{id}/update_stock/` - Update variant stock (requires auth)

## Admin Panel

Access the Django admin at `http://localhost:8000/admin/`

Create a superuser:
```bash
python manage.py createsuperuser
```

## Architecture

The backend follows SOLID principles with:

- **Models Layer**: Django models with proper relationships and validation
- **Service Layer**: Business logic separated from API layer
- **API Layer**: DRF ViewSets with optimized serializers
- **Admin Layer**: Comprehensive admin interface with inlines

## Key Features

✓ 3-tier category system (tier1 > tier2 > tier3)
✓ Product variants with individual SKU, price, and stock
✓ Multiple images per product with primary image selection
✓ Product specifications as key-value pairs
✓ Product tags for categorization
✓ Stock management with automatic status updates
✓ Sale pricing with discount calculation
✓ Product flags (isNew, isOnSale, isFeatured, isBestseller)
✓ Auto-generated slugs from product names
✓ Comprehensive filtering and search capabilities
