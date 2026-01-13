#!/usr/bin/env python
import os
import sys

if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'plasrubber_api.settings')

    # Apply Python 3.14 compatibility patch before importing Django
    if sys.version_info >= (3, 14):
        from plasrubber_api.patch_django import patch_context_dict
        patch_context_dict()

    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise
    execute_from_command_line(sys.argv)
