"""
Service Layer for Product Management
Following SOLID principles:
- Single Responsibility: Each service handles one business concern
- Open/Closed: Services can be extended without modification
- Dependency Inversion: Services depend on abstractions (models)
"""
from typing import Optional, List, Dict, Any
from django.db import transaction
from django.db.models import Q, Prefetch
from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import UploadedFile
from PIL import Image
import os
import uuid
from .models import (
    Product, Category, ProductImage, ProductVariant,
    ProductSpecification, ProductTag
)


class ProductService:
    """
    Core product business logic.
    Single Responsibility: Product CRUD and business rules.
    """

    @staticmethod
    def get_product_by_id(product_id: int) -> Optional[Product]:
        """Get product by ID with all related data."""
        try:
            return Product.objects.select_related('category').prefetch_related(
                'images',
                'variants',
                'specifications',
                'tags'
            ).get(pk=product_id)
        except Product.DoesNotExist:
            return None

    @staticmethod
    def get_product_by_sku(sku: str) -> Optional[Product]:
        """Get product by SKU."""
        try:
            return Product.objects.select_related('category').prefetch_related(
                'images',
                'variants',
                'specifications',
                'tags'
            ).get(sku=sku)
        except Product.DoesNotExist:
            return None

    @staticmethod
    def get_product_by_slug(slug: str) -> Optional[Product]:
        """Get product by slug."""
        try:
            return Product.objects.select_related('category').prefetch_related(
                'images',
                'variants',
                'specifications',
                'tags'
            ).get(slug=slug)
        except Product.DoesNotExist:
            return None

    @staticmethod
    def list_products(filters: Optional[Dict[str, Any]] = None):
        """
        List products with optional filters.
        DRY: Reusable filtering logic.
        """
        queryset = Product.objects.select_related('category').prefetch_related(
            'images',
            'variants'
        )

        if filters:
            if 'category_tier1' in filters:
                queryset = queryset.filter(category__tier1=filters['category_tier1'])
            if 'category_tier2' in filters:
                queryset = queryset.filter(category__tier2=filters['category_tier2'])
            if 'category_tier3' in filters:
                queryset = queryset.filter(category__tier3=filters['category_tier3'])
            if 'is_featured' in filters:
                queryset = queryset.filter(is_featured=filters['is_featured'])
            if 'is_on_sale' in filters:
                queryset = queryset.filter(is_on_sale=filters['is_on_sale'])
            if 'is_new' in filters:
                queryset = queryset.filter(is_new=filters['is_new'])
            if 'stock_status' in filters:
                queryset = queryset.filter(stock_status=filters['stock_status'])
            if 'search' in filters:
                search_term = filters['search']
                queryset = queryset.filter(
                    Q(name__icontains=search_term) |
                    Q(description__icontains=search_term) |
                    Q(sku__icontains=search_term)
                )

        return queryset

    @staticmethod
    @transaction.atomic
    def create_product(product_data: Dict[str, Any]) -> Product:
        """
        Create a new product with all related data.
        Transaction ensures data integrity (ACID principles).
        """
        # Extract related data
        category_data = product_data.pop('category', None)
        images_data = product_data.pop('images', [])
        variants_data = product_data.pop('variants', [])
        specifications_data = product_data.pop('specifications', {})
        tags_data = product_data.pop('tags', [])

        # Get or create category
        category = CategoryService.get_or_create_category(
            tier1=category_data['tier1'],
            tier2=category_data['tier2'],
            tier3=category_data['tier3']
        )

        # Create product
        product = Product.objects.create(category=category, **product_data)

        # Create images
        if images_data:
            ProductImageService.create_images(product, images_data)

        # Create variants
        if variants_data:
            ProductVariantService.create_variants(product, variants_data)

        # Create specifications
        if specifications_data:
            ProductSpecificationService.create_specifications(product, specifications_data)

        # Create tags
        if tags_data:
            ProductTagService.create_tags(product, tags_data)

        return product

    @staticmethod
    @transaction.atomic
    def update_product(product: Product, update_data: Dict[str, Any]) -> Product:
        """Update product and related data."""
        # Update category if provided
        if 'category' in update_data:
            category_data = update_data.pop('category')
            product.category = CategoryService.get_or_create_category(
                tier1=category_data['tier1'],
                tier2=category_data['tier2'],
                tier3=category_data['tier3']
            )

        # Update images if provided
        if 'images' in update_data:
            images_data = update_data.pop('images')
            product.images.all().delete()
            ProductImageService.create_images(product, images_data)

        # Update variants if provided
        if 'variants' in update_data:
            variants_data = update_data.pop('variants')
            product.variants.all().delete()
            ProductVariantService.create_variants(product, variants_data)

        # Update specifications if provided
        if 'specifications' in update_data:
            specs_data = update_data.pop('specifications')
            product.specifications.all().delete()
            ProductSpecificationService.create_specifications(product, specs_data)

        # Update tags if provided
        if 'tags' in update_data:
            tags_data = update_data.pop('tags')
            product.tags.all().delete()
            ProductTagService.create_tags(product, tags_data)

        # Update product fields
        for field, value in update_data.items():
            setattr(product, field, value)

        product.save()
        return product

    @staticmethod
    def delete_product(product: Product) -> None:
        """Delete product (cascades to related data)."""
        product.delete()


class CategoryService:
    """
    Category management service.
    Single Responsibility: Category operations only.
    """

    @staticmethod
    def get_or_create_category(tier1: str, tier2: str, tier3: str) -> Category:
        """Get or create a category with 3-tier structure."""
        category, created = Category.objects.get_or_create(
            tier3=tier3,
            defaults={'tier1': tier1, 'tier2': tier2}
        )
        return category

    @staticmethod
    def list_all_categories() -> List[Category]:
        """List all categories."""
        return list(Category.objects.all())

    @staticmethod
    def get_tier1_categories() -> List[str]:
        """Get unique tier1 categories."""
        return list(Category.objects.values_list('tier1', flat=True).distinct())

    @staticmethod
    def get_tier2_by_tier1(tier1: str) -> List[str]:
        """Get tier2 categories for a given tier1."""
        return list(
            Category.objects.filter(tier1=tier1)
            .values_list('tier2', flat=True)
            .distinct()
        )


class ProductImageUploadService:
    """
    Product image upload and validation service.
    Single Responsibility: Handle file uploads with validation.
    """

    ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp']
    MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
    MIN_DIMENSION = 400
    MAX_DIMENSION = 4000

    @classmethod
    def validate_image(cls, image_file: UploadedFile) -> Dict[str, Any]:
        """
        Validate image file.
        Returns dict with 'valid' (bool) and 'errors' (list) keys.
        """
        errors = []

        # Check file extension
        file_ext = image_file.name.split('.')[-1].lower()
        if file_ext not in cls.ALLOWED_EXTENSIONS:
            errors.append(f"Invalid file type. Allowed: {', '.join(cls.ALLOWED_EXTENSIONS)}")

        # Check file size
        if image_file.size > cls.MAX_FILE_SIZE:
            errors.append(f"File too large. Max size: {cls.MAX_FILE_SIZE / (1024*1024)}MB")

        # Check image dimensions
        try:
            img = Image.open(image_file)
            width, height = img.size

            if width < cls.MIN_DIMENSION or height < cls.MIN_DIMENSION:
                errors.append(f"Image too small. Minimum dimensions: {cls.MIN_DIMENSION}x{cls.MIN_DIMENSION}px")

            if width > cls.MAX_DIMENSION or height > cls.MAX_DIMENSION:
                errors.append(f"Image too large. Maximum dimensions: {cls.MAX_DIMENSION}x{cls.MAX_DIMENSION}px")

            # Reset file pointer after reading
            image_file.seek(0)
        except Exception as e:
            errors.append(f"Invalid image file: {str(e)}")

        return {
            'valid': len(errors) == 0,
            'errors': errors
        }

    @classmethod
    @transaction.atomic
    def save_product_image(
        cls,
        product: Product,
        image_file: UploadedFile,
        is_primary: bool = False,
        alt_text: str = ''
    ) -> ProductImage:
        """
        Validate and save a single product image.
        Raises ValidationError if validation fails.
        """
        # Validate image
        validation = cls.validate_image(image_file)
        if not validation['valid']:
            raise ValidationError({'image': validation['errors']})

        # Create ProductImage instance
        product_image = ProductImage(
            product=product,
            image=image_file,
            alt_text=alt_text or product.name,
            is_primary=is_primary
        )
        product_image.save()

        return product_image

    @classmethod
    @transaction.atomic
    def save_multiple_images(
        cls,
        product: Product,
        image_files: List[UploadedFile]
    ) -> List[ProductImage]:
        """
        Validate and save multiple product images.
        First image is set as primary if no primary exists.
        Raises ValidationError if any validation fails.
        """
        # Validate all images first
        all_errors = []
        for idx, image_file in enumerate(image_files):
            validation = cls.validate_image(image_file)
            if not validation['valid']:
                all_errors.append(f"Image {idx + 1}: {', '.join(validation['errors'])}")

        if all_errors:
            raise ValidationError({'images': all_errors})

        # Check if product has a primary image
        has_primary = product.images.filter(is_primary=True).exists()

        # Save all images
        images = []
        for idx, image_file in enumerate(image_files):
            is_primary = (idx == 0 and not has_primary)
            product_image = ProductImage(
                product=product,
                image=image_file,
                alt_text=product.name,
                is_primary=is_primary,
                display_order=product.images.count() + idx
            )
            product_image.save()
            images.append(product_image)

        return images

    @staticmethod
    @transaction.atomic
    def delete_image(product_image_id: int) -> bool:
        """
        Delete a product image from database and filesystem.
        If it was primary, set another image as primary.
        Returns True if successful, False if image not found.
        """
        try:
            product_image = ProductImage.objects.get(pk=product_image_id)
            product = product_image.product
            was_primary = product_image.is_primary

            # Delete file from filesystem
            if product_image.image and os.path.isfile(product_image.image.path):
                os.remove(product_image.image.path)

            # Delete database record
            product_image.delete()

            # If deleted image was primary, set another as primary
            if was_primary:
                first_image = product.images.first()
                if first_image:
                    first_image.is_primary = True
                    first_image.save()

            return True
        except ProductImage.DoesNotExist:
            return False


class ProductImageService:
    """
    Product image management (URL-based - legacy).
    Single Responsibility: Image operations only.
    """

    @staticmethod
    def create_images(product: Product, images_data: List[Dict[str, Any]]) -> List[ProductImage]:
        """Create multiple images for a product."""
        images = []
        for idx, image_data in enumerate(images_data):
            image = ProductImage.objects.create(
                product=product,
                url=image_data['url'],
                alt_text=image_data.get('alt', product.name),
                is_primary=image_data.get('isPrimary', idx == 0),
                display_order=idx
            )
            images.append(image)
        return images

    @staticmethod
    def set_primary_image(product: Product, image_id: int) -> Optional[ProductImage]:
        """Set an image as primary."""
        try:
            image = ProductImage.objects.get(pk=image_id, product=product)
            image.is_primary = True
            image.save()
            return image
        except ProductImage.DoesNotExist:
            return None


class ProductVariantService:
    """
    Product variant management.
    Single Responsibility: Variant operations only.
    """

    @staticmethod
    def create_variants(product: Product, variants_data: List[Dict[str, Any]]) -> List[ProductVariant]:
        """Create multiple variants for a product."""
        variants = []
        for variant_data in variants_data:
            variant = ProductVariant.objects.create(
                product=product,
                name=variant_data['name'],
                value=variant_data['value'],
                sku=variant_data['sku'],
                price=variant_data['price'],
                stock_quantity=variant_data.get('stockQuantity', 0),
                image_url=variant_data.get('image', '')
            )
            variants.append(variant)
        return variants

    @staticmethod
    def update_variant_stock(variant_id: int, quantity: int) -> Optional[ProductVariant]:
        """Update variant stock quantity."""
        try:
            variant = ProductVariant.objects.get(pk=variant_id)
            variant.stock_quantity = quantity
            variant.save()
            return variant
        except ProductVariant.DoesNotExist:
            return None


class ProductSpecificationService:
    """
    Product specification management.
    Single Responsibility: Specification operations only.
    """

    @staticmethod
    def create_specifications(product: Product, specs_data: Dict[str, str]) -> List[ProductSpecification]:
        """Create specifications from a dictionary."""
        specifications = []
        for idx, (key, value) in enumerate(specs_data.items()):
            spec = ProductSpecification.objects.create(
                product=product,
                key=key,
                value=value,
                display_order=idx
            )
            specifications.append(spec)
        return specifications


class ProductTagService:
    """
    Product tag management.
    Single Responsibility: Tag operations only.
    """

    @staticmethod
    def create_tags(product: Product, tags_data: List[str]) -> List[ProductTag]:
        """Create tags for a product."""
        tags = []
        for tag_name in tags_data:
            tag = ProductTag.objects.create(
                product=product,
                name=tag_name
            )
            tags.append(tag)
        return tags

    @staticmethod
    def get_all_tags() -> List[str]:
        """Get all unique tag names."""
        return list(ProductTag.objects.values_list('name', flat=True).distinct())


class StockService:
    """
    Stock management service.
    Single Responsibility: Stock operations only.
    """

    @staticmethod
    @transaction.atomic
    def update_product_stock(product: Product, quantity: int) -> Product:
        """Update product stock and auto-update status."""
        product.stock_quantity = quantity
        product.save()  # save() method auto-updates stock_status
        return product

    @staticmethod
    @transaction.atomic
    def decrease_stock(product: Product, quantity: int) -> bool:
        """
        Decrease stock by quantity (for orders).
        Returns True if successful, False if insufficient stock.
        """
        if product.stock_quantity >= quantity:
            product.stock_quantity -= quantity
            product.save()
            return True
        return False

    @staticmethod
    @transaction.atomic
    def increase_stock(product: Product, quantity: int) -> Product:
        """Increase stock by quantity (for restocking)."""
        product.stock_quantity += quantity
        product.save()
        return product

    @staticmethod
    def get_low_stock_products(threshold: Optional[int] = None) -> List[Product]:
        """Get products with low stock."""
        if threshold is None:
            return list(Product.objects.filter(stock_status='low_stock'))
        return list(Product.objects.filter(stock_quantity__lte=threshold))
