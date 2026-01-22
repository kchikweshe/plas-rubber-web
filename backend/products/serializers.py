"""
DRF Serializers for Product API
Following DRY and SOLID principles.
"""
from rest_framework import serializers
from .models import (
    Product, Category, MainCategory, SubCategory,
    ProductImage, ProductVariant,
    ProductSpecification, ProductTag,
    Brand, Material
)


class BrandSerializer(serializers.ModelSerializer):
    """Serializer for brands."""
    product_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Brand
        fields = ['id', 'name', 'slug', 'description', 'logo', 'website', 'is_active', 'product_count']
        read_only_fields = ['slug']

    def get_product_count(self, obj):
        """Return the number of products for this brand."""
        return obj.products.count()


class MaterialSerializer(serializers.ModelSerializer):
    """Serializer for materials."""
    product_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Material
        fields = ['id', 'name', 'slug', 'description', 'properties', 'is_active', 'product_count']
        read_only_fields = ['slug']

    def get_product_count(self, obj):
        """Return the number of products using this material."""
        return obj.products.count()


class MainCategorySerializer(serializers.ModelSerializer):
    """Serializer for main (tier 1) categories."""

    class Meta:
        model = MainCategory
        fields = ['id', 'name', 'slug', 'description']


class SubCategorySerializer(serializers.ModelSerializer):
    """Serializer for sub (tier 2) categories."""
    main_category = MainCategorySerializer(read_only=True)
    main_category_id = serializers.PrimaryKeyRelatedField(
        queryset=MainCategory.objects.all(),
        source='main_category',
        write_only=True
    )

    class Meta:
        model = SubCategory
        fields = ['id', 'name', 'slug', 'description', 'main_category', 'main_category_id']


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for final (tier 3) categories with full hierarchy."""
    subcategory = SubCategorySerializer(read_only=True)
    subcategory_id = serializers.PrimaryKeyRelatedField(
        queryset=SubCategory.objects.all(),
        source='subcategory',
        write_only=True
    )
    full_path = serializers.ReadOnlyField()
    main_category = MainCategorySerializer(read_only=True)

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'subcategory', 'subcategory_id', 'full_path', 'main_category']


class ProductImageSerializer(serializers.ModelSerializer):
    """Serializer for product images."""
    image_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'image_url', 'alt_text', 'is_primary', 'display_order']

    def get_image_url(self, obj):
        """Return the full URL for the image."""
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class ProductVariantSerializer(serializers.ModelSerializer):
    """Serializer for product variants."""

    class Meta:
        model = ProductVariant
        fields = [
            'id', 'name', 'value', 'sku', 'price',
            'stock_quantity', 'image_url'
        ]


class ProductSpecificationSerializer(serializers.ModelSerializer):
    """Serializer for product specifications."""

    class Meta:
        model = ProductSpecification
        fields = ['id', 'key', 'value', 'display_order']


class ProductTagSerializer(serializers.ModelSerializer):
    """Serializer for product tags."""

    class Meta:
        model = ProductTag
        fields = ['id', 'name']


class ProductListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for product listings.
    Follows DRY: Separate serializers for list vs detail.
    """
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    materials = serializers.SerializerMethodField(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    discount_percentage = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            'id', 'sku', 'name', 'slug', 'price', 'original_price',
            'currency', 'primary_image', 'images', 'category', 'brand', 'materials',
            'stock_status', 'is_new', 'is_on_sale', 'is_featured',
            'is_bestseller', 'discount_percentage'
        ]

    def get_materials(self, obj):
        """Return list of material names."""
        return [material.name for material in obj.materials.all()]


class ProductDetailSerializer(serializers.ModelSerializer):
    """
    Comprehensive serializer for product detail view.
    Includes all related data.
    """
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    materials = MaterialSerializer(many=True, read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    specifications = ProductSpecificationSerializer(many=True, read_only=True)
    tags = ProductTagSerializer(many=True, read_only=True)
    discount_percentage = serializers.ReadOnlyField()

    # Nested dimensions object
    dimensions = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'sku', 'name', 'description', 'slug', 'category',
            'price', 'original_price', 'currency',
            'stock_quantity', 'stock_status', 'low_stock_threshold',
            'is_new', 'is_on_sale', 'is_featured', 'is_bestseller',
            'images', 'primary_image',
            'has_variants', 'variants', 'variant_type',
            'brand', 'materials', 'weight', 'dimensions',
            'specifications', 'tags',
            'discount_percentage',
            'created_at', 'updated_at'
        ]

    def get_dimensions(self, obj):
        """Format dimensions as nested object."""
        if obj.dimension_length or obj.dimension_width or obj.dimension_height:
            return {
                'length': float(obj.dimension_length) if obj.dimension_length else None,
                'width': float(obj.dimension_width) if obj.dimension_width else None,
                'height': float(obj.dimension_height) if obj.dimension_height else None,
                'unit': obj.dimension_unit
            }
        return None


class ProductCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating/updating products.
    Handles nested writes for related objects.
    """
    category = CategorySerializer()
    brand_id = serializers.PrimaryKeyRelatedField(
        queryset=Brand.objects.filter(is_active=True),
        source='brand',
        required=False,
        allow_null=True
    )
    material_ids = serializers.PrimaryKeyRelatedField(
        queryset=Material.objects.filter(is_active=True),
        source='materials',
        many=True,
        required=True
    )
    images = ProductImageSerializer(many=True, required=False)
    variants = ProductVariantSerializer(many=True, required=False)
    specifications = serializers.DictField(required=False)
    tags = serializers.ListField(child=serializers.CharField(), required=False)

    # Nested dimensions
    dimensions = serializers.DictField(required=False, write_only=True)

    class Meta:
        model = Product
        fields = [
            'sku', 'name', 'description', 'slug', 'category',
            'price', 'original_price', 'currency',
            'stock_quantity', 'stock_status', 'low_stock_threshold',
            'is_new', 'is_on_sale', 'is_featured', 'is_bestseller',
            'primary_image',
            'has_variants', 'variant_type',
            'brand_id', 'material_ids', 'weight', 'dimensions',
            'images', 'variants', 'specifications', 'tags'
        ]

    def validate(self, attrs):
        """Validate product data."""
        # Ensure at least one material is provided
        if not attrs.get('materials'):
            raise serializers.ValidationError(
                {"material_ids": "A product must have at least one material."}
            )

        # Ensure sale items have original price
        if attrs.get('is_on_sale') and not attrs.get('original_price'):
            raise serializers.ValidationError(
                "Products on sale must have an original_price"
            )

        # Ensure original price is higher than sale price
        if attrs.get('original_price') and attrs.get('price'):
            if attrs['original_price'] <= attrs['price']:
                raise serializers.ValidationError(
                    "original_price must be higher than price"
                )

        # Ensure products with variants have variant_type
        if attrs.get('has_variants') and not attrs.get('variant_type'):
            raise serializers.ValidationError(
                "Products with variants must have a variant_type"
            )

        return attrs

    def create(self, validated_data):
        """Create product with nested objects using service layer."""
        from .services import ProductService

        # Extract dimensions
        dimensions = validated_data.pop('dimensions', None)
        if dimensions:
            validated_data['dimension_length'] = dimensions.get('length')
            validated_data['dimension_width'] = dimensions.get('width')
            validated_data['dimension_height'] = dimensions.get('height')
            validated_data['dimension_unit'] = dimensions.get('unit', 'cm')

        # Use service layer for creation
        product = ProductService.create_product(validated_data)
        return product

    def update(self, instance, validated_data):
        """Update product with nested objects using service layer."""
        from .services import ProductService

        # Extract dimensions
        dimensions = validated_data.pop('dimensions', None)
        if dimensions:
            validated_data['dimension_length'] = dimensions.get('length')
            validated_data['dimension_width'] = dimensions.get('width')
            validated_data['dimension_height'] = dimensions.get('height')
            validated_data['dimension_unit'] = dimensions.get('unit', 'cm')

        # Use service layer for update
        product = ProductService.update_product(instance, validated_data)
        return product
