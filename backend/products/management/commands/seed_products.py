"""
Management command to seed the database with sample PlasRubber products.
Based on ZBMS category structure: www.zbms.co.zw
"""
from django.core.management.base import BaseCommand
from products.models import Category, Product, ProductImage, ProductSpecification
from decimal import Decimal
import random


class Command(BaseCommand):
    help = 'Seeds the database with sample PlasRubber products'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing data before seeding',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write('Clearing existing data...')
            Product.objects.all().delete()
            Category.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('[OK] Data cleared'))

        self.stdout.write('Seeding categories and products...')

        # Create categories and products
        self.create_plastic_rubber_products()

        self.stdout.write(self.style.SUCCESS(f'[OK] Successfully seeded database'))
        self.stdout.write(self.style.SUCCESS(f'  Categories: {Category.objects.count()}'))
        self.stdout.write(self.style.SUCCESS(f'  Products: {Product.objects.count()}'))

    def create_plastic_rubber_products(self):
        """Create Plastic & Rubber products based on ZBMS structure"""

        # BINS category
        bins_products = [
            {
                'name': '120L Wheelie Bin',
                'sku': 'BIN-120L-001',
                'description': 'Heavy duty 120L wheelie bin for waste management. UV stabilized plastic construction.',
                'price': Decimal('45.00'),
                'stock_quantity': 25,
                'is_featured': True,
                'specs': {'Capacity': '120 Liters', 'Material': 'HDPE', 'Color': 'Green', 'Wheels': 'Yes'},
            },
            {
                'name': '240L Industrial Wheelie Bin',
                'sku': 'BIN-240L-001',
                'description': 'Extra large 240L industrial wheelie bin with reinforced construction.',
                'price': Decimal('75.00'),
                'stock_quantity': 15,
                'specs': {'Capacity': '240 Liters', 'Material': 'HDPE', 'Color': 'Black', 'Wheels': 'Yes'},
            },
            {
                'name': 'Desktop Waste Bin 5L',
                'sku': 'BIN-005L-001',
                'description': 'Compact desktop waste bin for office use.',
                'price': Decimal('5.50'),
                'stock_quantity': 100,
                'is_new': True,
                'specs': {'Capacity': '5 Liters', 'Material': 'PP', 'Color': 'Grey'},
            },
        ]

        # BUCKETS category
        buckets_products = [
            {
                'name': '20L Plastic Bucket with Handle',
                'sku': 'BUCKET-20L-001',
                'description': 'Durable 20L plastic bucket with metal handle. Perfect for construction and household use.',
                'price': Decimal('8.50'),
                'original_price': Decimal('12.00'),
                'stock_quantity': 150,
                'is_on_sale': True,
                'is_bestseller': True,
                'specs': {'Capacity': '20 Liters', 'Material': 'PP', 'Handle': 'Metal'},
            },
            {
                'name': '10L Multi-Purpose Bucket',
                'sku': 'BUCKET-10L-001',
                'description': 'Versatile 10L bucket for various applications.',
                'price': Decimal('6.00'),
                'stock_quantity': 200,
                'specs': {'Capacity': '10 Liters', 'Material': 'PP', 'Handle': 'Plastic'},
            },
        ]

        # CONTAINERS category
        containers_products = [
            {
                'name': '50L Storage Container with Lid',
                'sku': 'CONT-50L-001',
                'description': 'Stackable storage container with secure lid. Ideal for storing grains, tools, and supplies.',
                'price': Decimal('18.00'),
                'stock_quantity': 60,
                'is_featured': True,
                'specs': {'Capacity': '50 Liters', 'Material': 'PP', 'Stackable': 'Yes', 'Lid': 'Included'},
            },
            {
                'name': '100L Heavy Duty Container',
                'sku': 'CONT-100L-001',
                'description': 'Industrial grade 100L container for bulk storage.',
                'price': Decimal('30.00'),
                'stock_quantity': 40,
                'specs': {'Capacity': '100 Liters', 'Material': 'HDPE', 'Stackable': 'Yes', 'Lid': 'Included'},
            },
        ]

        # PIPES category (most comprehensive)
        pipes_products = [
            {
                'name': 'PVC Pipe 110mm Class E (3m)',
                'sku': 'PIPE-PVC-110E-3M',
                'description': 'Class E PVC pipe, 110mm diameter, 3 meters length. For drainage and sewerage systems.',
                'price': Decimal('12.50'),
                'stock_quantity': 200,
                'is_bestseller': True,
                'is_featured': True,
                'specs': {'Diameter': '110mm', 'Length': '3 meters', 'Class': 'E', 'Material': 'PVC', 'Pressure': 'Low'},
                'has_variants': True,
                'variant_type': 'Length',
            },
            {
                'name': 'PVC Pipe 110mm Class E (6m)',
                'sku': 'PIPE-PVC-110E-6M',
                'description': 'Class E PVC pipe, 110mm diameter, 6 meters length. For drainage and sewerage systems.',
                'price': Decimal('24.00'),
                'stock_quantity': 150,
                'specs': {'Diameter': '110mm', 'Length': '6 meters', 'Class': 'E', 'Material': 'PVC', 'Pressure': 'Low'},
            },
            {
                'name': 'PVC Pipe 63mm Class D (3m)',
                'sku': 'PIPE-PVC-63D-3M',
                'description': 'Class D PVC pipe, 63mm diameter, 3 meters length. For water distribution.',
                'price': Decimal('9.00'),
                'stock_quantity': 180,
                'specs': {'Diameter': '63mm', 'Length': '3 meters', 'Class': 'D', 'Material': 'PVC', 'Pressure': 'Medium'},
            },
            {
                'name': 'Poly Pipe 25mm (50m roll)',
                'sku': 'PIPE-POLY-25-50M',
                'description': 'Flexible polyethylene pipe for irrigation and water supply. UV resistant.',
                'price': Decimal('45.00'),
                'stock_quantity': 50,
                'is_featured': True,
                'specs': {'Diameter': '25mm', 'Length': '50 meters', 'Material': 'Polyethylene', 'Use': 'Irrigation'},
            },
            {
                'name': 'PPR Pipe 20mm (4m)',
                'sku': 'PIPE-PPR-20-4M',
                'description': 'PPR pipe for hot and cold water systems. Heat resistant up to 95°C.',
                'price': Decimal('8.50'),
                'stock_quantity': 120,
                'is_new': True,
                'specs': {'Diameter': '20mm', 'Length': '4 meters', 'Material': 'PPR', 'Max Temp': '95°C'},
            },
        ]

        # PACKAGING category
        packaging_products = [
            {
                'name': 'Heavy Duty Refuse Bags 100pc',
                'sku': 'PKG-REFUSE-100',
                'description': 'Pack of 100 heavy duty black refuse bags. 75x90cm size.',
                'price': Decimal('15.00'),
                'stock_quantity': 80,
                'is_bestseller': True,
                'specs': {'Quantity': '100 pieces', 'Size': '75x90cm', 'Thickness': '60 microns', 'Color': 'Black'},
            },
            {
                'name': 'Ziplock Bags Assorted Sizes 50pc',
                'sku': 'PKG-ZIPLOCK-50',
                'description': 'Assorted sizes ziplock bags for food storage and organization.',
                'price': Decimal('6.50'),
                'stock_quantity': 150,
                'is_new': True,
                'specs': {'Quantity': '50 pieces', 'Sizes': 'Assorted', 'Use': 'Food Safe'},
            },
            {
                'name': 'Pallet Wrap 500m',
                'sku': 'PKG-WRAP-500M',
                'description': 'Industrial pallet wrap for securing loads. 500 meter roll.',
                'price': Decimal('28.00'),
                'stock_quantity': 40,
                'specs': {'Length': '500 meters', 'Width': '500mm', 'Thickness': '20 microns'},
            },
        ]

        # NETS category
        nets_products = [
            {
                'name': 'Shade Net 80% 3x50m',
                'sku': 'NET-SHADE-80-3X50',
                'description': '80% shade net for agricultural use. UV stabilized. 3 meters x 50 meters.',
                'price': Decimal('95.00'),
                'stock_quantity': 25,
                'is_featured': True,
                'specs': {'Shade %': '80%', 'Width': '3 meters', 'Length': '50 meters', 'Material': 'HDPE'},
            },
            {
                'name': 'Barrier Net 2x100m',
                'sku': 'NET-BARRIER-2X100',
                'description': 'Safety barrier net for construction sites. 2m x 100m roll.',
                'price': Decimal('65.00'),
                'stock_quantity': 15,
                'specs': {'Width': '2 meters', 'Length': '100 meters', 'Material': 'HDPE', 'Color': 'Orange'},
            },
        ]

        # TRUNKING category
        trunking_products = [
            {
                'name': 'PVC Trunking 25x16mm (3m)',
                'sku': 'TRUNK-25X16-3M',
                'description': 'PVC cable trunking for electrical installations. 25x16mm, 3 meter length.',
                'price': Decimal('4.50'),
                'stock_quantity': 200,
                'specs': {'Size': '25x16mm', 'Length': '3 meters', 'Material': 'PVC', 'Color': 'White'},
            },
        ]

        # LUNCHBOXES category
        lunchboxes_products = [
            {
                'name': 'Stackable Lunch Box 3-Tier',
                'sku': 'LUNCH-3TIER-001',
                'description': 'Convenient 3-tier stackable lunch box. BPA free.',
                'price': Decimal('12.00'),
                'stock_quantity': 75,
                'is_new': True,
                'specs': {'Tiers': '3', 'Material': 'PP', 'BPA Free': 'Yes', 'Microwave Safe': 'Yes'},
            },
        ]

        # DAM & POND category
        dam_products = [
            {
                'name': 'Dam Liner 6x8m (500 micron)',
                'sku': 'DAM-LINER-6X8-500',
                'description': 'Heavy duty HDPE dam liner. 6x8 meters, 500 micron thickness.',
                'price': Decimal('180.00'),
                'stock_quantity': 10,
                'is_featured': True,
                'specs': {'Size': '6x8 meters', 'Thickness': '500 microns', 'Material': 'HDPE', 'UV Resistant': 'Yes'},
            },
        ]

        # GREENHOUSE category
        greenhouse_products = [
            {
                'name': 'Greenhouse Plastic UV4 6x25m',
                'sku': 'GREEN-UV4-6X25',
                'description': 'UV4 greenhouse plastic sheeting. 6 meters wide x 25 meters long.',
                'price': Decimal('120.00'),
                'stock_quantity': 20,
                'specs': {'Width': '6 meters', 'Length': '25 meters', 'UV Protection': 'UV4', 'Thickness': '200 microns'},
            },
        ]

        # Combine all products by category
        categories_data = [
            ('Plastic & Rubber', 'Bins', 'Waste Bins', bins_products),
            ('Plastic & Rubber', 'Buckets', 'General Purpose', buckets_products),
            ('Plastic & Rubber', 'Containers', 'Storage Containers', containers_products),
            ('Plastic & Rubber', 'Pipes', 'PVC Pipes', pipes_products),
            ('Plastic & Rubber', 'Packaging', 'Bags & Wraps', packaging_products),
            ('Plastic & Rubber', 'Nets', 'Shade & Barrier', nets_products),
            ('Plastic & Rubber', 'Trunking', 'Cable Management', trunking_products),
            ('Plastic & Rubber', 'Lunchboxes', 'Food Containers', lunchboxes_products),
            ('Plastic & Rubber', 'Dam & Pond', 'Liners', dam_products),
            ('Plastic & Rubber', 'Greenhouse', 'Covers', greenhouse_products),
        ]

        for tier1, tier2, tier3, products in categories_data:
            # Create or get category
            category, created = Category.objects.get_or_create(
                tier1=tier1,
                tier2=tier2,
                tier3=tier3
            )

            if created:
                self.stdout.write(f'  Created category: {category}')

            # Create products
            for product_data in products:
                specs = product_data.pop('specs', {})

                product, created = Product.objects.get_or_create(
                    sku=product_data['sku'],
                    defaults={
                        'category': category,
                        **product_data,
                    }
                )

                if created:
                    # Add specifications
                    for key, value in specs.items():
                        ProductSpecification.objects.create(
                            product=product,
                            key=key,
                            value=value
                        )

                    # Add sample image
                    ProductImage.objects.create(
                        product=product,
                        url=f'https://placehold.co/600x600/2DB55D/FFFFFF?text={product.name[:20]}',
                        alt_text=product.name,
                        is_primary=True
                    )

                    self.stdout.write(f'    Created product: {product.name}')
