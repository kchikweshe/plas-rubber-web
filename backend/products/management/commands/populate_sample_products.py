"""
Management command to populate the database with 20 sample products.

Usage:
    python manage.py populate_sample_products
    python manage.py populate_sample_products --clear  # Clear existing data first
"""
from django.core.management.base import BaseCommand
from django.core.files.base import ContentFile
from products.models import (
    Brand, Material, MainCategory, SubCategory, Category, Product, ProductImage
)
from decimal import Decimal
import random


class Command(BaseCommand):
    help = 'Populates the database with 20 sample products'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing products before populating',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write(self.style.WARNING('Clearing existing data...'))
            Product.objects.all().delete()
            ProductImage.objects.all().delete()
            Category.objects.all().delete()
            SubCategory.objects.all().delete()
            MainCategory.objects.all().delete()
            Brand.objects.all().delete()
            Material.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('✓ Existing data cleared'))

        self.stdout.write('Creating sample data...')

        # Create Brands
        brands_data = [
            {'name': 'PlastiCorp', 'description': 'Leading manufacturer of plastic products'},
            {'name': 'RubberTech', 'description': 'Quality rubber solutions'},
            {'name': 'IndustrialPro', 'description': 'Industrial-grade materials'},
            {'name': 'FlexiPlast', 'description': 'Flexible plastic solutions'},
            {'name': 'DuraSeal', 'description': 'Durable sealing products'},
        ]
        brands = []
        for brand_data in brands_data:
            brand, created = Brand.objects.get_or_create(**brand_data)
            brands.append(brand)
            if created:
                self.stdout.write(f'  Created brand: {brand.name}')

        # Create Materials
        materials_data = [
            {'name': 'PVC', 'description': 'Polyvinyl Chloride - versatile thermoplastic'},
            {'name': 'Natural Rubber', 'description': 'High-quality natural rubber'},
            {'name': 'EPDM', 'description': 'Ethylene Propylene Diene Monomer rubber'},
            {'name': 'Silicone', 'description': 'Silicone-based materials'},
            {'name': 'Neoprene', 'description': 'Synthetic rubber, polychloroprene'},
            {'name': 'Polyethylene', 'description': 'PE plastic material'},
            {'name': 'Polypropylene', 'description': 'PP thermoplastic polymer'},
        ]
        materials = []
        for material_data in materials_data:
            material, created = Material.objects.get_or_create(**material_data)
            materials.append(material)
            if created:
                self.stdout.write(f'  Created material: {material.name}')

        # Create Category Hierarchy
        # Main Category: Plastic & Rubber
        main_cat, _ = MainCategory.objects.get_or_create(
            name='Plastic & Rubber',
            defaults={'description': 'Industrial plastic and rubber products'}
        )

        # SubCategories
        pipes_sub, _ = SubCategory.objects.get_or_create(
            main_category=main_cat,
            name='Pipes',
            defaults={'description': 'Various types of pipes'}
        )
        sheets_sub, _ = SubCategory.objects.get_or_create(
            main_category=main_cat,
            name='Sheets',
            defaults={'description': 'Plastic and rubber sheets'}
        )
        seals_sub, _ = SubCategory.objects.get_or_create(
            main_category=main_cat,
            name='Seals & Gaskets',
            defaults={'description': 'Sealing solutions'}
        )
        belts_sub, _ = SubCategory.objects.get_or_create(
            main_category=main_cat,
            name='Belts',
            defaults={'description': 'Rubber belts and conveyor systems'}
        )

        # Final Categories
        categories_data = [
            {'subcategory': pipes_sub, 'name': 'PVC Pipes'},
            {'subcategory': pipes_sub, 'name': 'Rubber Hoses'},
            {'subcategory': sheets_sub, 'name': 'PVC Sheets'},
            {'subcategory': sheets_sub, 'name': 'Rubber Mats'},
            {'subcategory': seals_sub, 'name': 'O-Rings'},
            {'subcategory': seals_sub, 'name': 'Gaskets'},
            {'subcategory': belts_sub, 'name': 'Conveyor Belts'},
            {'subcategory': belts_sub, 'name': 'V-Belts'},
        ]
        categories = []
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(**cat_data)
            categories.append(category)
            if created:
                self.stdout.write(f'  Created category: {category.full_path}')

        # Create 20 Sample Products
        products_data = [
            {
                'name': 'Industrial PVC Pipe 2-inch',
                'description': 'Heavy-duty PVC pipe suitable for industrial applications. Resistant to corrosion and chemicals.',
                'price': Decimal('45.99'),
                'original_price': Decimal('59.99'),
                'stock_quantity': 150,
                'category': categories[0],
                'materials': [materials[0]],
            },
            {
                'name': 'Flexible Rubber Hose 1-inch',
                'description': 'High-pressure flexible rubber hose. Perfect for water and air applications.',
                'price': Decimal('29.99'),
                'stock_quantity': 200,
                'category': categories[1],
                'materials': [materials[1]],
            },
            {
                'name': 'Clear PVC Sheet 4x8 ft',
                'description': 'Transparent PVC sheet ideal for windows, partitions, and protective barriers.',
                'price': Decimal('89.99'),
                'original_price': Decimal('109.99'),
                'stock_quantity': 50,
                'category': categories[2],
                'materials': [materials[0]],
            },
            {
                'name': 'Anti-Slip Rubber Mat',
                'description': 'Heavy-duty anti-slip rubber mat for industrial and commercial use.',
                'price': Decimal('39.99'),
                'stock_quantity': 120,
                'category': categories[3],
                'materials': [materials[1], materials[2]],
            },
            {
                'name': 'Silicone O-Ring Set',
                'description': 'Complete set of silicone O-rings in various sizes. Temperature resistant.',
                'price': Decimal('24.99'),
                'stock_quantity': 300,
                'category': categories[4],
                'materials': [materials[3]],
            },
            {
                'name': 'EPDM Rubber Gasket',
                'description': 'Weather-resistant EPDM rubber gasket for sealing applications.',
                'price': Decimal('12.99'),
                'stock_quantity': 500,
                'category': categories[5],
                'materials': [materials[2]],
            },
            {
                'name': 'Heavy-Duty Conveyor Belt 36-inch',
                'description': 'Industrial conveyor belt with high tensile strength. Oil and heat resistant.',
                'price': Decimal('299.99'),
                'original_price': Decimal('349.99'),
                'stock_quantity': 25,
                'category': categories[6],
                'materials': [materials[1], materials[4]],
            },
            {
                'name': 'V-Belt for Industrial Machinery',
                'description': 'High-performance V-belt designed for industrial machinery and equipment.',
                'price': Decimal('34.99'),
                'stock_quantity': 180,
                'category': categories[7],
                'materials': [materials[4]],
            },
            {
                'name': 'PVC Pipe 4-inch Schedule 40',
                'description': 'Standard Schedule 40 PVC pipe for plumbing and drainage systems.',
                'price': Decimal('65.99'),
                'stock_quantity': 100,
                'category': categories[0],
                'materials': [materials[0]],
            },
            {
                'name': 'Hydraulic Rubber Hose 3/4-inch',
                'description': 'High-pressure hydraulic hose with steel wire reinforcement.',
                'price': Decimal('54.99'),
                'original_price': Decimal('69.99'),
                'stock_quantity': 75,
                'category': categories[1],
                'materials': [materials[1]],
            },
            {
                'name': 'Black PVC Sheet 3x6 ft',
                'description': 'Black PVC sheet for signage, displays, and industrial applications.',
                'price': Decimal('49.99'),
                'stock_quantity': 90,
                'category': categories[2],
                'materials': [materials[0]],
            },
            {
                'name': 'Neoprene Rubber Sheet',
                'description': 'Versatile neoprene rubber sheet with excellent chemical resistance.',
                'price': Decimal('79.99'),
                'stock_quantity': 60,
                'category': categories[3],
                'materials': [materials[4]],
            },
            {
                'name': 'Viton O-Ring Kit',
                'description': 'High-temperature Viton O-rings for demanding applications.',
                'price': Decimal('89.99'),
                'original_price': Decimal('119.99'),
                'stock_quantity': 45,
                'category': categories[4],
                'materials': [materials[1]],
            },
            {
                'name': 'Cork Rubber Gasket Material',
                'description': 'Cork rubber composite gasket material. Excellent for sealing.',
                'price': Decimal('19.99'),
                'stock_quantity': 250,
                'category': categories[5],
                'materials': [materials[1]],
            },
            {
                'name': 'Food Grade Conveyor Belt',
                'description': 'FDA-approved food grade conveyor belt for food processing.',
                'price': Decimal('399.99'),
                'stock_quantity': 15,
                'category': categories[6],
                'materials': [materials[5]],
            },
            {
                'name': 'Automotive V-Belt',
                'description': 'Heavy-duty V-belt for automotive and agricultural equipment.',
                'price': Decimal('28.99'),
                'stock_quantity': 220,
                'category': categories[7],
                'materials': [materials[4]],
            },
            {
                'name': 'PVC Drainage Pipe 6-inch',
                'description': 'Large diameter PVC pipe for drainage and sewer systems.',
                'price': Decimal('125.99'),
                'original_price': Decimal('149.99'),
                'stock_quantity': 40,
                'category': categories[0],
                'materials': [materials[0]],
            },
            {
                'name': 'Reinforced Rubber Tubing',
                'description': 'Multi-purpose reinforced rubber tubing. Flexible and durable.',
                'price': Decimal('22.99'),
                'stock_quantity': 350,
                'category': categories[1],
                'materials': [materials[1], materials[2]],
            },
            {
                'name': 'Expanded PVC Board',
                'description': 'Lightweight expanded PVC board for construction and displays.',
                'price': Decimal('35.99'),
                'stock_quantity': 110,
                'category': categories[2],
                'materials': [materials[0]],
            },
            {
                'name': 'Diamond Plate Rubber Runner',
                'description': 'Diamond plate pattern rubber runner for floors and walkways.',
                'price': Decimal('59.99'),
                'original_price': Decimal('74.99'),
                'stock_quantity': 85,
                'category': categories[3],
                'materials': [materials[1]],
            },
        ]

        created_count = 0
        for idx, product_data in enumerate(products_data, 1):
            materials_list = product_data.pop('materials')

            # Generate SKU
            sku = f'PROD-{idx:04d}'

            # Random stock status
            if product_data['stock_quantity'] > 100:
                stock_status = 'in_stock'
            elif product_data['stock_quantity'] > 50:
                stock_status = 'low_stock'
            else:
                stock_status = 'out_of_stock' if random.random() < 0.2 else 'in_stock'

            # Random flags
            is_featured = random.random() < 0.3  # 30% featured
            is_new = random.random() < 0.2  # 20% new
            is_bestseller = random.random() < 0.25  # 25% bestseller

            product, created = Product.objects.get_or_create(
                sku=sku,
                defaults={
                    **product_data,
                    'brand': random.choice(brands),
                    'stock_status': stock_status,
                    'is_featured': is_featured,
                    'is_new': is_new,
                    'is_bestseller': is_bestseller,
                    'is_on_sale': 'original_price' in product_data and product_data.get('original_price'),
                }
            )

            if created:
                # Add materials
                product.materials.set(materials_list)
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(
                        f'  ✓ Created product {idx}/20: {product.name} (SKU: {product.sku})'
                    )
                )

        self.stdout.write(
            self.style.SUCCESS(
                f'\n✅ Successfully created {created_count} sample products!'
            )
        )
        self.stdout.write(
            self.style.SUCCESS(
                f'Total products in database: {Product.objects.count()}'
            )
        )
