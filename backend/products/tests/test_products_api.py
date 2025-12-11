import pytest
from django.urls import reverse
from rest_framework.test import APIClient
from products.models import Product

@pytest.mark.django_db
def test_create_and_list_product(client):
    data = {'sku': 'PVC-001', 'name': 'PVC Pipe', 'price': '9.99'}
    response = client.post('/api/products/', data)
    assert response.status_code == 201
    r = client.get('/api/products/')
    assert r.status_code == 200
    assert len(r.json()) == 1
