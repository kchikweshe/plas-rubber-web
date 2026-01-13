"""
API ViewSets following SOLID principles.
Interface Segregation: Separate viewsets for different resources.
"""
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend

from .models import Product, Category, MainCategory, SubCategory, ProductVariant
from .serializers import (
    ProductListSerializer,
    ProductDetailSerializer,
    ProductCreateUpdateSerializer,
    CategorySerializer,
    MainCategorySerializer,
    SubCategorySerializer,
    ProductVariantSerializer
)
from .services import ProductService, CategoryService, StockService


class ProductViewSet(viewsets.ModelViewSet):
    """
    Product API ViewSet with list/detail serializer optimization.
    Follows DRY: Uses service layer for business logic.
    """
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = [
        'category', 'category__subcategory', 'category__subcategory__main_category',
        'is_featured', 'is_on_sale', 'is_new', 'is_bestseller',
        'stock_status'
    ]
    search_fields = ['name', 'description', 'sku']
    ordering_fields = ['created_at', 'price', 'name', 'stock_quantity']
    ordering = ['-created_at']

    def get_queryset(self):
        """
        Optimized queryset with select_related and prefetch_related.
        Follows DRY: Uses service layer.
        """
        filters = {}

        # Extract query parameters
        tier1 = self.request.query_params.get('tier1')
        tier2 = self.request.query_params.get('tier2')
        tier3 = self.request.query_params.get('tier3')
        featured = self.request.query_params.get('featured')
        on_sale = self.request.query_params.get('on_sale')
        new = self.request.query_params.get('new')
        search = self.request.query_params.get('search')

        if tier1:
            filters['category_tier1'] = tier1
        if tier2:
            filters['category_tier2'] = tier2
        if tier3:
            filters['category_tier3'] = tier3
        if featured:
            filters['is_featured'] = featured.lower() == 'true'
        if on_sale:
            filters['is_on_sale'] = on_sale.lower() == 'true'
        if new:
            filters['is_new'] = new.lower() == 'true'
        if search:
            filters['search'] = search

        return ProductService.list_products(filters)

    def get_serializer_class(self):
        """
        Use different serializers for list vs detail.
        Optimization: Lightweight serializer for listings.
        """
        if self.action == 'list':
            return ProductListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return ProductCreateUpdateSerializer
        return ProductDetailSerializer

    def retrieve(self, request, *args, **kwargs):
        """Get product by ID or slug."""
        lookup_value = kwargs.get('pk')

        # Try to get by ID first
        if lookup_value.isdigit():
            product = ProductService.get_product_by_id(int(lookup_value))
        else:
            # Try slug
            product = ProductService.get_product_by_slug(lookup_value)

        if not product:
            return Response(
                {'error': 'Product not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = self.get_serializer(product)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured products."""
        products = ProductService.list_products({'is_featured': True})
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def on_sale(self, request):
        """Get products on sale."""
        products = ProductService.list_products({'is_on_sale': True})
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def new_arrivals(self, request):
        """Get new arrival products."""
        products = ProductService.list_products({'is_new': True})
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_stock(self, request, pk=None):
        """
        Update product stock quantity.
        Uses service layer for business logic.
        """
        product = self.get_object()
        quantity = request.data.get('quantity')

        if quantity is None:
            return Response(
                {'error': 'quantity is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)
            if quantity < 0:
                raise ValueError
        except ValueError:
            return Response(
                {'error': 'quantity must be a non-negative integer'},
                status=status.HTTP_400_BAD_REQUEST
            )

        updated_product = StockService.update_product_stock(product, quantity)
        serializer = ProductDetailSerializer(updated_product)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def low_stock(self, request):
        """Get products with low stock."""
        threshold = request.query_params.get('threshold')

        if threshold:
            try:
                threshold = int(threshold)
                products = StockService.get_low_stock_products(threshold)
            except ValueError:
                return Response(
                    {'error': 'threshold must be an integer'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        else:
            products = StockService.get_low_stock_products()

        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)


class MainCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Main Category (Tier 1) API ViewSet (read-only).
    """
    queryset = MainCategory.objects.all().prefetch_related('subcategories')
    serializer_class = MainCategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'

    @action(detail=True, methods=['get'])
    def subcategories(self, request, slug=None):
        """Get all subcategories for this main category."""
        main_category = self.get_object()
        subcategories = main_category.subcategories.all()
        serializer = SubCategorySerializer(subcategories, many=True)
        return Response(serializer.data)


class SubCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Sub Category (Tier 2) API ViewSet (read-only).
    """
    queryset = SubCategory.objects.select_related('main_category').prefetch_related('categories')
    serializer_class = SubCategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'

    def get_queryset(self):
        """Filter by main category if provided."""
        queryset = super().get_queryset()
        main_category_id = self.request.query_params.get('main_category')
        if main_category_id:
            queryset = queryset.filter(main_category_id=main_category_id)
        return queryset

    @action(detail=True, methods=['get'])
    def categories(self, request, slug=None):
        """Get all final categories for this subcategory."""
        subcategory = self.get_object()
        categories = subcategory.categories.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Category (Tier 3) API ViewSet (read-only).
    Single Responsibility: Category operations only.
    """
    queryset = Category.objects.select_related('subcategory__main_category').all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'

    def get_queryset(self):
        """Filter by subcategory or main category if provided."""
        queryset = super().get_queryset()
        subcategory_id = self.request.query_params.get('subcategory')
        main_category_id = self.request.query_params.get('main_category')

        if subcategory_id:
            queryset = queryset.filter(subcategory_id=subcategory_id)
        elif main_category_id:
            queryset = queryset.filter(subcategory__main_category_id=main_category_id)

        return queryset

    @action(detail=False, methods=['get'])
    def tree(self, request):
        """
        Get full category hierarchy tree.
        Returns all main categories with their subcategories and categories.
        """
        main_categories = MainCategory.objects.prefetch_related(
            'subcategories__categories'
        ).all()

        tree = []
        for main_cat in main_categories:
            main_data = {
                'id': main_cat.id,
                'name': main_cat.name,
                'slug': main_cat.slug,
                'subcategories': []
            }

            for sub_cat in main_cat.subcategories.all():
                sub_data = {
                    'id': sub_cat.id,
                    'name': sub_cat.name,
                    'slug': sub_cat.slug,
                    'categories': []
                }

                for cat in sub_cat.categories.all():
                    cat_data = {
                        'id': cat.id,
                        'name': cat.name,
                        'slug': cat.slug,
                    }
                    sub_data['categories'].append(cat_data)

                main_data['subcategories'].append(sub_data)

            tree.append(main_data)

        return Response({'tree': tree})


class ProductVariantViewSet(viewsets.ModelViewSet):
    """
    Product Variant API ViewSet.
    Single Responsibility: Variant operations only.
    """
    queryset = ProductVariant.objects.all()
    serializer_class = ProductVariantSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        """Filter variants by product if product_id provided."""
        queryset = ProductVariant.objects.all()
        product_id = self.request.query_params.get('product_id')

        if product_id:
            queryset = queryset.filter(product_id=product_id)

        return queryset

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_stock(self, request, pk=None):
        """Update variant stock quantity."""
        from .services import ProductVariantService

        variant = self.get_object()
        quantity = request.data.get('quantity')

        if quantity is None:
            return Response(
                {'error': 'quantity is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)
            if quantity < 0:
                raise ValueError
        except ValueError:
            return Response(
                {'error': 'quantity must be a non-negative integer'},
                status=status.HTTP_400_BAD_REQUEST
            )

        updated_variant = ProductVariantService.update_variant_stock(variant.pk, quantity)
        if updated_variant:
            serializer = self.get_serializer(updated_variant)
            return Response(serializer.data)

        return Response(
            {'error': 'Variant not found'},
            status=status.HTTP_404_NOT_FOUND
        )
