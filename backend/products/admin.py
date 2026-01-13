from django.contrib import admin
from .models import (
    Product, Category, ProductImage, ProductVariant,
    ProductSpecification, ProductTag
)


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ('url', 'alt_text', 'is_primary', 'display_order')


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1
    fields = ('name', 'value', 'sku', 'price', 'stock_quantity', 'image_url')


class ProductSpecificationInline(admin.TabularInline):
    model = ProductSpecification
    extra = 1
    fields = ('key', 'value', 'display_order')


class ProductTagInline(admin.TabularInline):
    model = ProductTag
    extra = 1
    fields = ('name',)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'subcategory', 'created_at')
    search_fields = ('name', 'slug','subcategory')
    list_filter = ('name', 'slug','subcategory')


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'sku', 'name', 'price', 'stock_quantity', 'stock_status',
        'is_featured', 'is_on_sale', 'is_new', 'category'
    )
    list_filter = (
        'stock_status', 'is_featured', 'is_on_sale', 'is_new',
        'is_bestseller', 'category__name', 'category__name'
    )
    search_fields = ('name', 'sku', 'description')
    readonly_fields = ('created_at', 'updated_at', 'discount_percentage')

    fieldsets = (
        ('Basic Information', {
            'fields': ('sku', 'name', 'description', 'slug', 'category')
        }),
        ('Pricing', {
            'fields': ('price', 'original_price', 'currency', 'discount_percentage')
        }),
        ('Stock & Availability', {
            'fields': ('stock_quantity', 'stock_status', 'low_stock_threshold')
        }),
        ('Product Flags', {
            'fields': ('is_new', 'is_on_sale', 'is_featured', 'is_bestseller')
        }),
        ('Images', {
            'fields': ('primary_image',)
        }),
        ('Variants', {
            'fields': ('has_variants', 'variant_type')
        }),
        ('Metadata', {
            'fields': ('brand', 'material', 'weight'),
            'classes': ('collapse',)
        }),
        ('Dimensions', {
            'fields': (
                'dimension_length', 'dimension_width',
                'dimension_height', 'dimension_unit'
            ),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

    inlines = [
        ProductImageInline,
        ProductVariantInline,
        ProductSpecificationInline,
        ProductTagInline
    ]

    prepopulated_fields = {'slug': ('name',)}


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ('product', 'url', 'is_primary', 'display_order')
    list_filter = ('is_primary',)
    search_fields = ('product__name', 'alt_text')


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    list_display = ('product', 'name', 'sku', 'price', 'stock_quantity')
    search_fields = ('product__name', 'name', 'sku')
    list_filter = ('product',)


@admin.register(ProductSpecification)
class ProductSpecificationAdmin(admin.ModelAdmin):
    list_display = ('product', 'key', 'value', 'display_order')
    search_fields = ('product__name', 'key', 'value')


@admin.register(ProductTag)
class ProductTagAdmin(admin.ModelAdmin):
    list_display = ('product', 'name')
    search_fields = ('product__name', 'name')
    list_filter = ('name',)
