"""
Monkey patch for Django compatibility with Python 3.14
This fixes the 'super' object has no attribute 'dicts' error
Only needed until Django officially supports Python 3.14
"""
import sys


def patch_context_dict():
    """Patch Django's Context.__copy__ for Python 3.14 compatibility"""
    # Import here to avoid circular imports
    from django.template import context

    def patched_copy(self):
        """
        Fixed __copy__ for Python 3.14 compatibility.
        In Python 3.14, super() objects don't have __dict__ attribute.
        """
        # Create new instance without calling parent __copy__
        duplicate = context.Context()
        # Copy all dictionaries from current context
        duplicate.dicts = self.dicts.copy()
        return duplicate

    # Replace the method
    context.Context.__copy__ = patched_copy
    print("[OK] Applied Python 3.14 compatibility patch for Django")


# Auto-apply patch for Python 3.14+
if sys.version_info >= (3, 14):
    patch_context_dict()
