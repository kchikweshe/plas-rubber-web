# Complete the category restructure

import django.db.models.deletion
from django.db import migrations, models


def finalize_categories(apps, schema_editor):
    """Finalize the category restructure by setting the subcategory FK"""
    Category = apps.get_model('products', 'Category')
    SubCategory = apps.get_model('products', 'SubCategory')

    for cat in Category.objects.all():
        if cat.temp_subcategory_id:
            cat.subcategory_id = cat.temp_subcategory_id
            cat.name = cat.temp_name if cat.temp_name else cat.tier3
            cat.slug = ''  # Will be auto-generated on save
            cat.save()


def reverse_finalize(apps, schema_editor):
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('products', '0003_migrate_category_data'),
    ]

    operations = [
        # Add new fields to Category (nullable first)
        migrations.AddField(
            model_name='category',
            name='subcategory',
            field=models.ForeignKey(
                null=True,
                blank=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name='categories',
                to='products.subcategory'
            ),
        ),
        migrations.AddField(
            model_name='category',
            name='name',
            field=models.CharField(max_length=100, null=True, blank=True),
        ),
        migrations.AddField(
            model_name='category',
            name='slug',
            field=models.SlugField(blank=True, max_length=120),
        ),
        migrations.AddField(
            model_name='category',
            name='description',
            field=models.TextField(blank=True),
        ),

        # Populate the new fields
        migrations.RunPython(finalize_categories, reverse_finalize),

        # Make subcategory and name required
        migrations.AlterField(
            model_name='category',
            name='subcategory',
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name='categories',
                to='products.subcategory'
            ),
        ),
        migrations.AlterField(
            model_name='category',
            name='name',
            field=models.CharField(max_length=100),
        ),

        # Update model options
        migrations.AlterModelOptions(
            name='category',
            options={'ordering': ['subcategory', 'name'], 'verbose_name_plural': 'Categories'},
        ),

        # Remove old tier index
        migrations.RemoveIndex(
            model_name='category',
            name='products_ca_tier1_3ae0c2_idx',
        ),

        # Add new indexes
        migrations.AddIndex(
            model_name='category',
            index=models.Index(fields=['subcategory', 'name'], name='products_ca_subcate_d67895_idx'),
        ),
        migrations.AddIndex(
            model_name='category',
            index=models.Index(fields=['slug'], name='products_ca_slug_da4386_idx'),
        ),

        # Add unique together constraint
        migrations.AlterUniqueTogether(
            name='category',
            unique_together={('subcategory', 'name')},
        ),

        # Remove old tier fields
        migrations.RemoveField(
            model_name='category',
            name='tier1',
        ),
        migrations.RemoveField(
            model_name='category',
            name='tier2',
        ),
        migrations.RemoveField(
            model_name='category',
            name='tier3',
        ),

        # Remove temporary fields
        migrations.RemoveField(
            model_name='category',
            name='temp_subcategory_id',
        ),
        migrations.RemoveField(
            model_name='category',
            name='temp_name',
        ),
    ]
