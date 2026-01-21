from django.db import models
from django.utils.text import slugify
from django.core.validators import MinValueValidator
from django.core.exceptions import ValidationError
from decimal import Decimal
import os
import uuid


class Brand(models.Model):
    """
    Brand model for product manufacturers/suppliers.
    """
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)
    logo = models.ImageField(upload_to='brands/', blank=True, null=True)
    website = models.URLField(blank=True, null=True)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Brand"
        verbose_name_plural = "Brands"
        ordering = ['name']
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['slug']),
            models.Index(fields=['is_active']),
        ]

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Material(models.Model):
    """
    Material model for product composition.
    """
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)
    properties = models.JSONField(blank=True, null=True, help_text="Material properties as JSON")
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Material"
        verbose_name_plural = "Materials"
        ordering = ['name']
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['slug']),
            models.Index(fields=['is_active']),
        ]

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class MainCategory(models.Model):
    """
    Main (Tier 1) category - e.g., "Plastic & Rubber"
    """
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Main Category"
        verbose_name_plural = "Main Categories"
        ordering = ['name']
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['slug']),
        ]

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class SubCategory(models.Model):
    """
    Sub (Tier 2) category - e.g., "Pipes"
    """
    main_category = models.ForeignKey(
        MainCategory,
        on_delete=models.CASCADE,
        related_name='subcategories'
    )
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=120, blank=True)
    description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Sub Category"
        verbose_name_plural = "Sub Categories"
        ordering = ['main_category', 'name']
        unique_together = [['main_category', 'name']]
        indexes = [
            models.Index(fields=['main_category', 'name']),
            models.Index(fields=['slug']),
        ]

    def __str__(self):
        return f"{self.main_category.name} > {self.name}"

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Category(models.Model):
    """
    Final (Tier 3) category - e.g., "PVC Pipes"
    """
    subcategory = models.ForeignKey(
        SubCategory,
        on_delete=models.CASCADE,
        related_name='categories'
    )
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=120, blank=True)
    description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Categories"
        ordering = ['subcategory', 'name']
        unique_together = [['subcategory', 'name']]
        indexes = [
            models.Index(fields=['subcategory', 'name']),
            models.Index(fields=['slug']),
        ]

    def __str__(self):
        return f"{self.subcategory.main_category.name} > {self.subcategory.name} > {self.name}"

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    @property
    def full_path(self):
        """Returns the full category path"""
        return f"{self.subcategory.main_category.name} > {self.subcategory.name} > {self.name}"

    @property
    def main_category(self):
        """Quick access to main category"""
        return self.subcategory.main_category


class Product(models.Model):
    """
    Main product model with comprehensive fields.
    Open/Closed Principle: Can extend with new fields without modifying core logic.
    """
    STOCK_STATUS_CHOICES = [
        ('in_stock', 'In Stock'),
        ('low_stock', 'Low Stock'),
        ('out_of_stock', 'Out of Stock'),
        ('pre_order', 'Pre-Order'),
    ]

    CURRENCY_CHOICES = [
        ('USD', 'US Dollar'),
        ('ZWG', 'Zimbabwean Dollar'),
    ]

    # Basic Information
    sku = models.CharField(max_length=64, unique=True, db_index=True)
    name = models.CharField(max_length=255)
    description = models.TextField()
    slug = models.SlugField(max_length=300, unique=True, blank=True)

    # Category (Foreign Key for normalization - DRY principle)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='products'
    )

    # Brand and Materials
    brand = models.ForeignKey(
        Brand,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='products',
        help_text="Product brand/manufacturer"
    )
    materials = models.ManyToManyField(
        Material,
        related_name='products',
        blank=True,  # Temporarily blank for migration
        help_text="Materials used in the product (at least one required)"
    )

    # Pricing
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    original_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default='USD')

    # Stock & Availability
    stock_quantity = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    stock_status = models.CharField(max_length=20, choices=STOCK_STATUS_CHOICES, default='in_stock')
    low_stock_threshold = models.IntegerField(default=10, validators=[MinValueValidator(0)])

    # Product Flags
    is_new = models.BooleanField(default=False)
    is_on_sale = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    is_bestseller = models.BooleanField(default=False)

    # Primary image URL
    primary_image = models.URLField(blank=True)

    # Variants
    has_variants = models.BooleanField(default=False)
    variant_type = models.CharField(max_length=50, blank=True, null=True)

    # Metadata
    weight = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal('0.01'))]
    )

    # Dimensions
    dimension_length = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    dimension_width = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    dimension_height = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    dimension_unit = models.CharField(
        max_length=4,
        choices=[('cm', 'Centimeters'), ('inch', 'Inches')],
        default='cm',
        blank=True,
        null=True
    )

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['sku']),
            models.Index(fields=['slug']),
            models.Index(fields=['-created_at']),
            models.Index(fields=['is_featured', 'is_bestseller']),
            models.Index(fields=['stock_status']),
        ]

    def __str__(self):
        return self.name

    def clean(self):
        """Validate that at least one material is associated."""
        super().clean()
        if self.pk and not self.materials.exists():
            raise ValidationError({
                'materials': 'A product must have at least one material.'
            })

    def save(self, *args, **kwargs):
        """Auto-generate slug from name if not provided."""
        if not self.slug:
            self.slug = slugify(self.name)

        # Auto-update stock status based on quantity
        if self.stock_quantity == 0:
            self.stock_status = 'out_of_stock'
        elif self.stock_quantity <= self.low_stock_threshold:
            self.stock_status = 'low_stock'
        elif self.stock_status not in ['pre_order']:
            self.stock_status = 'in_stock'

        super().save(*args, **kwargs)

    @property
    def discount_percentage(self):
        """Calculate discount percentage if on sale."""
        if self.original_price and self.original_price > self.price:
            return round(((self.original_price - self.price) / self.original_price) * 100)
        return 0


def product_image_upload_path(instance, filename):
    """Generate upload path for product images."""
    ext = filename.split('.')[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    return os.path.join('products', 'images', str(instance.product.id), filename)


class ProductImage(models.Model):
    """
    Product images with multiple images per product.
    Single Responsibility: Manages product images only.
    """
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images'
    )
    image = models.ImageField(upload_to=product_image_upload_path, null=True, blank=True)
    alt_text = models.CharField(max_length=255, blank=True)
    is_primary = models.BooleanField(default=False)
    display_order = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', '-is_primary']
        indexes = [
            models.Index(fields=['product', 'is_primary']),
        ]

    def __str__(self):
        return f"{self.product.name} - Image {self.pk or 'new'}"

    def save(self, *args, **kwargs):
        """Ensure only one primary image per product."""
        if self.is_primary:
            ProductImage.objects.filter(
                product=self.product,
                is_primary=True
            ).exclude(pk=self.pk).update(is_primary=False)

            # Update product's primary_image field with the image URL
            if self.image:
                self.product.primary_image = self.image.url
                self.product.save(update_fields=['primary_image'])

        super().save(*args, **kwargs)


class ProductVariant(models.Model):
    """
    Product variants (e.g., different sizes, colors, lengths).
    Liskov Substitution: Variants can substitute products for pricing/stock.
    """
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='variants'
    )
    name = models.CharField(max_length=100)
    value = models.CharField(max_length=100)
    sku = models.CharField(max_length=64, unique=True, db_index=True)
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    stock_quantity = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    image_url = models.URLField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['product', 'name']
        indexes = [
            models.Index(fields=['product', 'sku']),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.name}"


class ProductSpecification(models.Model):
    """
    Product specifications as key-value pairs.
    Single Responsibility: Manages product specifications only.
    """
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='specifications'
    )
    key = models.CharField(max_length=100)
    value = models.CharField(max_length=255)
    display_order = models.IntegerField(default=0)

    class Meta:
        ordering = ['display_order', 'key']
        unique_together = ['product', 'key']

    def __str__(self):
        return f"{self.product.name} - {self.key}: {self.value}"


class ProductTag(models.Model):
    """
    Product tags for categorization and search.
    Single Responsibility: Manages product tags only.
    """
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='tags'
    )
    name = models.CharField(max_length=50, db_index=True)

    class Meta:
        unique_together = ['product', 'name']
        indexes = [
            models.Index(fields=['name']),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.name}"
