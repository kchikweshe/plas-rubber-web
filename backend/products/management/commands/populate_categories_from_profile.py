from django.core.management.base import BaseCommand
from products.models import MainCategory, SubCategory, Category


class Command(BaseCommand):
    help = 'Populate categories based on PlasRubber company profile'

    def handle(self, *args, **options):
        self.stdout.write('Starting category population...\n')

        # Define category structure
        category_structure = {
            'Plastic & Rubber': {
                'Sheeting': [
                    'Rubber Sheeting',
                    'Plastic Sheeting',
                    'Industrial Grade Sheeting',
                    'Commercial Grade Sheeting',
                ],
                'Moulded Products': [
                    'Moulded Rubber',
                    'Moulded Plastics',
                    'Custom Moulded Parts',
                ],
            },
            'Industrial Products': {
                'Mining Equipment': [
                    'Mining Rubber Products',
                    'Mining Hoses',
                    'Mining Conveyor Components',
                    'Protective Rubber Parts',
                ],
                'Agricultural Equipment': [
                    'Agricultural Rubber Products',
                    'Irrigation Components',
                    'Agricultural Hoses',
                    'Farm Equipment Parts',
                ],
                'Industrial Rubber': [
                    'Industrial Rubber Sheets',
                    'Industrial Seals',
                    'Industrial Gaskets',
                    'Anti-Vibration Mounts',
                ],
            },
            'Pipes & Fittings': {
                'Pipes': [
                    'HDPE Pipes',
                    'Rubber Pipes',
                    'Flexible Pipes',
                ],
                'Hoses': [
                    'Industrial Hoses',
                    'Garden Hoses',
                    'Flexible Hoses',
                    'Pressure Hoses',
                ],
                'Fittings': [
                    'Pipe Fittings',
                    'Hose Fittings',
                    'Coupling Fittings',
                    'Adapters',
                ],
                'Plumbing Fittings': [
                    'PVC Plumbing Fittings',
                    'Metal Plumbing Fittings',
                    'Connectors',
                    'Valves',
                ],
            },
            'Belting & Conveying': {
                'Conveyor Belts': [
                    'Industrial Conveyor Belts',
                    'Mining Conveyor Belts',
                    'Agricultural Conveyor Belts',
                    'Food Grade Conveyor Belts',
                ],
                'Drive Belts': [
                    'V-Belts (Vee Belts)',
                    'Fan Belts',
                    'Timing Belts',
                    'Serpentine Belts',
                ],
            },
            'Automotive Products': {
                'Automotive Rubber Parts': [
                    'Engine Mounts',
                    'Bushings',
                    'Grommets',
                    'Protective Boots',
                ],
                'Seals & Gaskets': [
                    'Engine Gaskets',
                    'Door Seals',
                    'Window Seals',
                    'O-Rings',
                ],
            },
        }

        # Track statistics
        main_created = 0
        sub_created = 0
        cat_created = 0

        # Create categories
        for main_cat_name, subcats in category_structure.items():
            main_cat, created = MainCategory.objects.get_or_create(
                name=main_cat_name,
                defaults={'description': f'{main_cat_name} products'}
            )
            if created:
                main_created += 1
                self.stdout.write(self.style.SUCCESS(f'[+] Created Main Category: {main_cat_name}'))
            else:
                self.stdout.write(f'  Main Category exists: {main_cat_name}')

            for subcat_name, cats in subcats.items():
                subcat, created = SubCategory.objects.get_or_create(
                    main_category=main_cat,
                    name=subcat_name,
                    defaults={'description': f'{subcat_name} products'}
                )
                if created:
                    sub_created += 1
                    self.stdout.write(self.style.SUCCESS(f'  [+] Created Sub Category: {subcat_name}'))
                else:
                    self.stdout.write(f'    Sub Category exists: {subcat_name}')

                for cat_name in cats:
                    cat, created = Category.objects.get_or_create(
                        subcategory=subcat,
                        name=cat_name,
                        defaults={'description': f'{cat_name}'}
                    )
                    if created:
                        cat_created += 1
                        self.stdout.write(self.style.SUCCESS(f'    [+] Created Category: {cat_name}'))
                    else:
                        self.stdout.write(f'      Category exists: {cat_name}')

        # Summary
        self.stdout.write(self.style.SUCCESS(f'\n[SUCCESS] Category population complete!'))
        self.stdout.write(f'  Created {main_created} main categories')
        self.stdout.write(f'  Created {sub_created} sub categories')
        self.stdout.write(f'  Created {cat_created} categories')
