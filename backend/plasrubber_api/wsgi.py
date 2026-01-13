import os

# Apply Python 3.14 compatibility patch before importing Django
from plasrubber_api.patch_django import patch_context_dict
patch_context_dict()

from django.core.wsgi import get_wsgi_application
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'plasrubber_api.settings')
application = get_wsgi_application()
