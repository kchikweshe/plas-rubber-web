from django import forms
from products.models import Product, Category, MainCategory, SubCategory, ProductTag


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
            'is_featured',
            'is_new',
            'is_bestseller',
            'is_on_sale',
            'primary_image',
            'brand',
            'material',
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
            'brand': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'Enter brand name'
            }),
            'material': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'Enter material'
            }),
            'primary_image': forms.URLInput(attrs={
                'class': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plas-green-500 focus:border-transparent',
                'placeholder': 'https://example.com/image.jpg'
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

    def clean(self):
        """Validate price relationships"""
        cleaned_data = super().clean()
        price = cleaned_data.get('price')
        original_price = cleaned_data.get('original_price')

        if price and original_price and original_price < price:
            raise forms.ValidationError('Original price cannot be less than the current price.')

        return cleaned_data

    def save(self, commit=True):
        """Save product and handle tags"""
        instance = super().save(commit=commit)

        if commit:
            # Handle tags
            tags_input = self.cleaned_data.get('tags_input', '')
            if tags_input:
                # Clear existing tags
                instance.tags.all().delete()
                # Create new tags
                tag_names = [tag.strip() for tag in tags_input.split(',') if tag.strip()]
                for tag_name in tag_names:
                    ProductTag.objects.create(product=instance, name=tag_name)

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
