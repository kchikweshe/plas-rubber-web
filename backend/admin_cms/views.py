from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib import messages
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from django.db.models import Q, Count
from products.models import Product, Category, MainCategory, SubCategory
from .forms import ProductForm, CategoryForm, MainCategoryForm, SubCategoryForm


def is_staff_user(user):
    """Check if user is staff"""
    return user.is_staff


@login_required
@user_passes_test(is_staff_user)
def dashboard(request):
    """Admin dashboard with statistics"""
    # Calculate statistics
    total_products = Product.objects.count()
    total_categories = Category.objects.count()
    low_stock = Product.objects.filter(stock_status='low_stock').count()
    out_of_stock = Product.objects.filter(stock_status='out_of_stock').count()

    # Get recent products
    recent_products = Product.objects.select_related('category').order_by('-created_at')[:5]

    context = {
        'stats': {
            'total_products': total_products,
            'total_categories': total_categories,
            'low_stock': low_stock,
            'out_of_stock': out_of_stock,
        },
        'recent_products': recent_products,
    }

    return render(request, 'admin/dashboard.html', context)


@login_required
@user_passes_test(is_staff_user)
def product_list(request):
    """List all products with search and filter"""
    products = Product.objects.select_related('category').all()

    # Search
    search_query = request.GET.get('search', '')
    if search_query:
        products = products.filter(
            Q(name__icontains=search_query) | Q(sku__icontains=search_query)
        )

    # Filter by category
    category_filter = request.GET.get('category', '')
    if category_filter:
        products = products.filter(category_id=category_filter)

    # Filter by stock status
    stock_filter = request.GET.get('stock_status', '')
    if stock_filter:
        products = products.filter(stock_status=stock_filter)

    # Order by
    order_by = request.GET.get('order_by', '-created_at')
    products = products.order_by(order_by)

    # Pagination
    paginator = Paginator(products, 20)  # 20 products per page
    page = request.GET.get('page', 1)

    try:
        products_page = paginator.page(page)
    except PageNotAnInteger:
        products_page = paginator.page(1)
    except EmptyPage:
        products_page = paginator.page(paginator.num_pages)

    # Get all categories for filter dropdown
    all_categories = Category.objects.all()

    context = {
        'products': products_page,
        'categories': all_categories,
        'search_query': search_query,
        'category_filter': category_filter,
        'stock_filter': stock_filter,
        'order_by': order_by,
    }

    return render(request, 'admin/products/list.html', context)


@login_required
@user_passes_test(is_staff_user)
def product_create(request):
    """Create a new product"""
    if request.method == 'POST':
        from django.utils.datastructures import MultiValueDict

        # Debug: Check what's in request.FILES
        print("DEBUG - request.FILES keys:", list(request.FILES.keys()))
        print("DEBUG - request.POST keys:", list(request.POST.keys()))

        # Create a mutable copy of request.FILES
        files_dict = request.FILES.copy()

        # Collect individual image files into a list for the 'images' field
        image_files = []
        for i in range(1, 5):  # image1 to image4
            image_key = f'image{i}'
            if image_key in files_dict:
                image_files.append(files_dict[image_key])
                print(f"DEBUG - Found {image_key}: {files_dict[image_key].name}")

        print(f"DEBUG - Total image files collected: {len(image_files)}")

        # Add the collected images to the 'images' field
        if image_files:
            files_dict.setlist('images', image_files)
            print(f"DEBUG - Set 'images' field with {len(image_files)} files")
            print(f"DEBUG - files_dict keys after setlist: {list(files_dict.keys())}")
        else:
            print("DEBUG - No image files found, 'images' field not set")

        # IMPORTANT: Pass files_dict (not request.FILES) so form sees the 'images' field
        form = ProductForm(request.POST, files_dict)

        if form.is_valid():
            product = form.save()
            messages.success(request, f'Product "{product.name}" created successfully!')
            return redirect('cms:product_list')
        else:
            print("DEBUG - Form errors:", form.errors)
            messages.error(request, f'Please correct the errors below. {form.errors}')
    else:
        form = ProductForm()

    context = {
        'form': form,
        'product': None,
    }

    return render(request, 'admin/products/form.html', context)


@login_required
@user_passes_test(is_staff_user)
def product_edit(request, product_id):
    """Edit an existing product"""
    product = get_object_or_404(Product, pk=product_id)

    if request.method == 'POST':
        from django.utils.datastructures import MultiValueDict

        # Create a mutable copy of request.FILES
        files_dict = request.FILES.copy()

        # Collect individual image files into a list for the 'images' field
        image_files = []
        for i in range(1, 5):  # image1 to image4
            image_key = f'image{i}'
            if image_key in files_dict:
                image_files.append(files_dict[image_key])

        # Add the collected images to the 'images' field
        if image_files:
            files_dict.setlist('images', image_files)

        form = ProductForm(request.POST, files_dict, instance=product)
        if form.is_valid():
            product = form.save()
            messages.success(request, f'Product "{product.name}" updated successfully!')
            return redirect('cms:product_list')
        else:
            messages.error(request, f'Please correct the errors below. {form.errors}')
    else:
        form = ProductForm(instance=product)

    context = {
        'form': form,
        'product': product,
    }

    return render(request, 'admin/products/form.html', context)


@login_required
@user_passes_test(is_staff_user)
def product_delete(request, product_id):
    """Delete a product"""
    product = get_object_or_404(Product, pk=product_id)

    if request.method == 'POST':
        product_name = product.name
        product.delete()
        messages.success(request, f'Product "{product_name}" deleted successfully!')
        return redirect('cms:product_list')

    # If GET request, show confirmation (handled by list template with JS confirm)
    return redirect('cms:product_list')


@login_required
@user_passes_test(is_staff_user)
def category_list(request):
    """List all categories"""
    categories = Category.objects.select_related(
        'subcategory__main_category'
    ).order_by('subcategory__main_category__name', 'subcategory__name', 'name')

    # Search
    search_query = request.GET.get('search', '')
    if search_query:
        categories = categories.filter(
            Q(name__icontains=search_query) |
            Q(subcategory__name__icontains=search_query) |
            Q(subcategory__main_category__name__icontains=search_query)
        )

    # Pagination
    paginator = Paginator(categories, 12)  # 12 categories per page
    page = request.GET.get('page', 1)

    try:
        categories_page = paginator.page(page)
    except PageNotAnInteger:
        categories_page = paginator.page(1)
    except EmptyPage:
        categories_page = paginator.page(paginator.num_pages)

    context = {
        'categories': categories_page,
        'search_query': search_query,
    }

    return render(request, 'admin/categories/list.html', context)


@login_required
@user_passes_test(is_staff_user)
def category_create(request):
    """Create a new category"""
    if request.method == 'POST':
        form = CategoryForm(request.POST)
        if form.is_valid():
            category = form.save()
            messages.success(request, f'Category "{category.name}" created successfully!')
            return redirect('cms:category_list')
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = CategoryForm()

    context = {
        'form': form,
        'category': None,
    }

    return render(request, 'admin/categories/form.html', context)


@login_required
@user_passes_test(is_staff_user)
def category_edit(request, category_id):
    """Edit an existing category"""
    category = get_object_or_404(Category, pk=category_id)

    if request.method == 'POST':
        form = CategoryForm(request.POST, instance=category)
        if form.is_valid():
            category = form.save()
            messages.success(request, f'Category "{category.name}" updated successfully!')
            return redirect('cms:category_list')
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = CategoryForm(instance=category)

    context = {
        'form': form,
        'category': category,
    }

    return render(request, 'admin/categories/form.html', context)


@login_required
@user_passes_test(is_staff_user)
def category_delete(request, category_id):
    """Delete a category"""
    category = get_object_or_404(Category, pk=category_id)

    if request.method == 'POST':
        category_name = category.name
        category.delete()
        messages.success(request, f'Category "{category_name}" deleted successfully!')
        return redirect('cms:category_list')

    # If GET request, show confirmation (handled by form template with JS confirm)
    return redirect('cms:category_list')
