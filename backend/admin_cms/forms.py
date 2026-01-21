from django import forms
from django.forms.widgets import FileInput
from products.models import Product, Category, MainCategory, SubCategory, ProductTag, Brand, Material


class MultipleFileInput(FileInput):
    allow_multiple_selected = True

    def __init__(self, attrs=None):
        attrs = attrs or {}
        attrs['multiple'] = True
        super().__init__(attrs)


class ProductForm(forms.ModelForm):
    """Form for creating and editing products"""

    # Add custom field for tags (comma-separated)
    tags_input = forms.CharField(
        required=False,
        label='Tags',
        widget=forms.TextInput(attrs={
            'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
            'placeholder': 'Enter tags separated by commas'
        }),
        help_text='Enter tags separated by commas'
    )

    # Add custom field for multiple image uploads

    # Custom image fields (not model fields, so don't include in Meta.fields)
    image1 = forms.ImageField(
        required=True,
        widget=forms.FileInput(attrs={
            'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
            'accept': 'image/jpeg,image/jpg,image/png,image/webp'
        }),
        help_text='Upload product image 1 (required)'
    )
    image2 = forms.ImageField(
        required=True,
        widget=forms.FileInput(attrs={
            'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
            'accept': 'image/jpeg,image/jpg,image/png,image/webp'
        }),
        help_text='Upload product image 2 (required)'
    )
    image3 = forms.ImageField(
        required=False,
        widget=forms.FileInput(attrs={
            'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
            'accept': 'image/jpeg,image/jpg,image/png,image/webp'
        }),
        help_text='Upload product image 3 (optional)'
    )
    image4 = forms.ImageField(
        required=False,
        widget=forms.FileInput(attrs={
            'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
            'accept': 'image/jpeg,image/jpg,image/png,image/webp'
        }),
        help_text='Upload product image 4 (optional)'
    )

    # Override brand field to use ModelChoiceField
    brand = forms.ModelChoiceField(
    queryset=Brand.objects.filter(is_active=True),
    required=False,
    label='Brand',
    widget=forms.Select(attrs={
        'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
    }),
    help_text='Select product brand'
)

    # Override materials field to use ModelMultipleChoiceField
    materials = forms.ModelMultipleChoiceField(
        queryset=Material.objects.filter(is_active=True),
        required=True,
        label='Materials',
        widget=forms.CheckboxSelectMultiple(attrs={
            'class': 'space-y-2'
        }),
        help_text='Select at least one material (required)'
    )

    class Meta:
        model = Product
        fields = [
            'name',
            'sku',
            'description',
            'price',
            'original_price',
            'currency',
            'stock_quantity',
            'stock_status',
            'category',
            'brand',
            'materials',
            'is_featured',
            'is_new',
            'is_bestseller',
            'is_on_sale',
        ]
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'Enter product name'
            }),
            'sku': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'e.g., PLR-001'
            }),
            'description': forms.Textarea(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'rows': 4,
                'placeholder': 'Enter product description'
            }),
            'price': forms.NumberInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'step': '0.01',
                'placeholder': '0.00'
            }),
            'original_price': forms.NumberInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'step': '0.01',
                'placeholder': '0.00'
            }),
            'currency': forms.Select(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
            }),
            'stock_quantity': forms.NumberInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': '0'
            }),
            'stock_status': forms.Select(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
            }),
            'category': forms.Select(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
            }),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Pre-populate tags if editing
        if self.instance.pk:
            tags = self.instance.tags.all()
            if tags:
                self.fields['tags_input'].initial = ', '.join([tag.name for tag in tags])

    def clean_sku(self):
        """Validate SKU uniqueness"""
        sku = self.cleaned_data.get('sku')
        if sku:
            qs = Product.objects.filter(sku=sku)
            if self.instance.pk:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise forms.ValidationError('A product with this SKU already exists.')
        return sku

    def clean_price(self):
        """Validate price is positive"""
        price = self.cleaned_data.get('price')
        if price is not None and price < 0:
            raise forms.ValidationError('Price must be a positive number.')
        return price

    def clean_materials(self):
        """Validate at least one material is selected"""
        materials = self.cleaned_data.get('materials')
        if not materials or not materials.exists():
            raise forms.ValidationError('Please select at least one material.')
        return materials

    def clean(self):
        """Validate price relationships and image requirements"""
        cleaned_data = super().clean()
        price = cleaned_data.get('price')
        original_price = cleaned_data.get('original_price')

        if price and original_price and original_price < price:
            raise forms.ValidationError('Original price cannot be less than the current price.')

        # Validate image requirements for new products
        if not self.instance.pk:  # New product
            images = self.files.getlist('images')
            print(f"DEBUG - clean() method: self.files.keys() = {list(self.files.keys())}")
            print(f"DEBUG - clean() method: images from getlist = {images}")
            print(f"DEBUG - clean() method: len(images) = {len(images) if images else 0}")
            if not images or len(images) < 2:
                raise forms.ValidationError('Please upload at least 2 images for a new product.')
        else:  # Existing product
            # Check if product will have at least 1 image after save
            existing_images_count = self.instance.images.count()
            new_images = self.files.getlist('images')
            if existing_images_count == 0 and not new_images:
                raise forms.ValidationError('Product must have at least 1 image.')

        return cleaned_data

    def save(self, commit=True):
        """Save product and handle materials, tags, and images"""
        # Save the product first (without commit to handle M2M)
        instance = super().save(commit=False)

        if commit:
            instance.save()

            # Handle materials (ManyToMany relationship)
            materials = self.cleaned_data.get('materials')
            if materials:
                instance.materials.set(materials)

            # Handle tags
            tags_input = self.cleaned_data.get('tags_input', '')
            if tags_input:
                # Clear existing tags
                instance.tags.all().delete()
                # Create new tags
                tag_names = [tag.strip() for tag in tags_input.split(',') if tag.strip()]
                for tag_name in tag_names:
                    ProductTag.objects.create(product=instance, name=tag_name)

            # Handle image uploads
            image_files = self.files.getlist('images')
            if image_files:
                from products.services import ProductImageUploadService
                try:
                    ProductImageUploadService.save_multiple_images(instance, image_files)
                except Exception as e:
                    # If image upload fails, add error to form
                    self.add_error('images', str(e))
                    raise

        return instance


class MainCategoryForm(forms.ModelForm):
    """Form for creating and editing main categories"""

    class Meta:
        model = MainCategory
        fields = ['name', 'slug', 'description']
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'e.g., Plastic & Rubber'
            }),
            'slug': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'plastic-rubber (auto-generated if left blank)'
            }),
            'description': forms.Textarea(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'rows': 3,
                'placeholder': 'Enter category description'
            }),
        }


class SubCategoryForm(forms.ModelForm):
    """Form for creating and editing subcategories"""

    class Meta:
        model = SubCategory
        fields = ['main_category', 'name', 'slug', 'description']
        widgets = {
            'main_category': forms.Select(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
            }),
            'name': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'e.g., Pipes'
            }),
            'slug': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'pipes (auto-generated if left blank)'
            }),
            'description': forms.Textarea(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'rows': 3,
                'placeholder': 'Enter subcategory description'
            }),
        }


class CategoryForm(forms.ModelForm):
    """Form for creating and editing final categories"""

    class Meta:
        model = Category
        fields = ['subcategory', 'name', 'slug', 'description']
        widgets = {
            'subcategory': forms.Select(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent'
            }),
            'name': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'e.g., PVC Pipes'
            }),
            'slug': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'pvc-pipes (auto-generated if left blank)'
            }),
            'description': forms.Textarea(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'rows': 3,
                'placeholder': 'Enter category description'
            }),
        }
