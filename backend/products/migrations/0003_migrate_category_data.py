# Data migration to convert old tier structure to new 3-table structure

from django.db import migrations, models
from django.utils.text import slugify


def migrate_categories_forward(apps, schema_editor):
    """Migrate old tier1/tier2/tier3 to MainCategory > SubCategory > Category"""
    OldCategory = apps.get_model('products', 'Category')
    MainCategory = apps.get_model('products', 'MainCategory')
    SubCategory = apps.get_model('products', 'SubCategory')

    # Track created categories to avoid duplicates
    main_cats = {}
    sub_cats = {}

    # Get all old categories
    old_categories = OldCategory.objects.all()

    for old_cat in old_categories:
        # Create or get MainCategory (tier1)
        if old_cat.tier1 not in main_cats:
            main_cat, created = MainCategory.objects.get_or_create(
                name=old_cat.tier1,
                defaults={
                    'slug': slugify(old_cat.tier1),
                    'description': ''
                }
            )
            main_cats[old_cat.tier1] = main_cat
        else:
            main_cat = main_cats[old_cat.tier1]

        # Create or get SubCategory (tier2)
        sub_key = f"{old_cat.tier1}::{old_cat.tier2}"
        if sub_key not in sub_cats:
            sub_cat, created = SubCategory.objects.get_or_create(
                main_category=main_cat,
                name=old_cat.tier2,
                defaults={
                    'slug': slugify(old_cat.tier2),
                    'description': ''
                }
            )
            sub_cats[sub_key] = sub_cat
        else:
            sub_cat = sub_cats[sub_key]

        # Store the subcategory ID in the old category for later use
        # We'll add a temporary field in the next migration
        old_cat.temp_subcategory_id = sub_cat.id
        old_cat.temp_name = old_cat.tier3
        old_cat.save()


def migrate_categories_reverse(apps, schema_editor):
    """Reverse migration - not fully implemented as it would lose data"""
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('products', '0002_create_new_category_models'),
    ]

    operations = [
        # Add temporary fields to store migration data
        migrations.AddField(
            model_name='category',
            name='temp_subcategory_id',
            field=models.IntegerField(null=True, blank=True),
        ),
        migrations.AddField(
            model_name='category',
            name='temp_name',
            field=models.CharField(max_length=100, null=True, blank=True),
        ),

        # Run the data migration
        migrations.RunPython(migrate_categories_forward, migrate_categories_reverse),
    ]
