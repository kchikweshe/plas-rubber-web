# Generated manually for category restructure

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('products', '0001_initial'),
    ]

    operations = [
        # Create MainCategory model
        migrations.CreateModel(
            name='MainCategory',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=100, unique=True)),
                ('slug', models.SlugField(blank=True, max_length=120, unique=True)),
                ('description', models.TextField(blank=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'verbose_name': 'Main Category',
                'verbose_name_plural': 'Main Categories',
                'ordering': ['name'],
            },
        ),

        # Create SubCategory model
        migrations.CreateModel(
            name='SubCategory',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=100)),
                ('slug', models.SlugField(blank=True, max_length=120)),
                ('description', models.TextField(blank=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('main_category', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='subcategories', to='products.maincategory')),
            ],
            options={
                'verbose_name': 'Sub Category',
                'verbose_name_plural': 'Sub Categories',
                'ordering': ['main_category', 'name'],
            },
        ),

        # Add indexes to MainCategory
        migrations.AddIndex(
            model_name='maincategory',
            index=models.Index(fields=['name'], name='products_ma_name_22bfa7_idx'),
        ),
        migrations.AddIndex(
            model_name='maincategory',
            index=models.Index(fields=['slug'], name='products_ma_slug_e8505d_idx'),
        ),

        # Add indexes to SubCategory
        migrations.AddIndex(
            model_name='subcategory',
            index=models.Index(fields=['main_category', 'name'], name='products_su_main_ca_f6166b_idx'),
        ),
        migrations.AddIndex(
            model_name='subcategory',
            index=models.Index(fields=['slug'], name='products_su_slug_1d2aa7_idx'),
        ),

        # Add unique together constraint for SubCategory
        migrations.AlterUniqueTogether(
            name='subcategory',
            unique_together={('main_category', 'name')},
        ),
    ]
