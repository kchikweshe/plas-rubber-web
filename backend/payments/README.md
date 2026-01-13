# Payment System

A flexible, testable payment integration system using the **Adapter Pattern**.

## Features

✅ **Multiple Payment Providers** - Paynow (default), Stripe, or custom
✅ **Adapter Pattern** - Easy to switch providers or add new ones
✅ **Dependency Injection** - Highly testable with mock adapters
✅ **Type Safe** - Full type hints for better IDE support
✅ **Comprehensive Tests** - Unit and integration tests included
✅ **SOLID Principles** - Clean, maintainable architecture

## Quick Start

### 1. Install Dependencies

```bash
pip install requests  # For Paynow
pip install stripe    # For Stripe (optional)
```

### 2. Configure in Django Settings

```python
# settings.py
PAYMENT_PROVIDER = 'paynow'  # or 'stripe'

PAYMENT_CONFIG = {
    'paynow': {
        'integration_id': 'your-integration-id',
        'integration_key': 'your-integration-key',
        'return_url': 'https://yoursite.com/payment/return',
        'result_url': 'https://yoursite.com/payment/result',
        'sandbox': True
    }
}
```

### 3. Use in Your Code

```python
from decimal import Decimal
from payments.services import PaymentService

# Create service
service = PaymentService()

# Initialize payment
result = service.initialize_payment(
    amount=Decimal('100.00'),
    currency='USD',
    reference='ORDER-123',
    customer_email='customer@example.com'
)

# Redirect customer to payment page
if result.is_pending():
    return redirect(result.redirect_url)
```

## Architecture

```
payments/
├── adapters/
│   ├── __init__.py
│   ├── base.py              # PaymentAdapter interface
│   ├── paynow_adapter.py    # Paynow implementation
│   └── stripe_adapter.py    # Stripe implementation
├── tests/
│   ├── __init__.py
│   ├── test_adapters.py     # Adapter tests
│   └── test_services.py     # Service tests
├── __init__.py
├── services.py              # PaymentService & Factory
├── examples.py              # Usage examples
└── README.md                # This file
```

## Supported Providers

### Paynow (Default)
- **Best for:** Zimbabwe-based businesses
- **Currencies:** USD primarily
- **Features:** Mobile money, card payments
- **Sandbox:** Yes

### Stripe
- **Best for:** International businesses
- **Currencies:** 135+ currencies
- **Features:** Cards, wallets, local payment methods
- **Sandbox:** Test mode with test keys

## Usage Examples

### Using Specific Provider

```python
from payments.services import PaymentFactory

# Paynow
paynow_service = PaymentFactory.create_paynow_service(config)

# Stripe
stripe_service = PaymentFactory.create_stripe_service(config)
```

### Verify Payment

```python
result = service.verify_payment(transaction_id)

if result.is_successful():
    order.mark_as_paid()
```

### Process Webhook

```python
result = service.process_webhook(payload)

if result.is_successful():
    order = Order.objects.get(reference=result.reference)
    order.mark_as_paid()
```

### Refund Payment

```python
# Full refund
result = service.refund_payment(
    transaction_id='tx_123',
    reason='Customer request'
)

# Partial refund
result = service.refund_payment(
    transaction_id='tx_123',
    amount=Decimal('50.00')
)
```

## Testing

### Run All Tests

```bash
python -m pytest payments/tests/ -v
```

### Run Specific Tests

```bash
# Test adapters
python -m pytest payments/tests/test_adapters.py -v

# Test service
python -m pytest payments/tests/test_services.py -v
```

### Using Mock Adapter in Tests

```python
from payments.adapters.base import PaymentAdapter, PaymentResult, PaymentStatus

class MockAdapter(PaymentAdapter):
    def validate_config(self): pass
    def get_provider_name(self): return "Mock"

    def initialize_payment(self, amount, currency, reference, customer_email, metadata=None):
        return PaymentResult(
            status=PaymentStatus.SUCCESSFUL,
            transaction_id='mock-123',
            reference=reference,
            amount=amount
        )

    # ... implement other methods

# Use in test
service = PaymentService(adapter=MockAdapter())
```

## Adding New Provider

### 1. Create Adapter

```python
# payments/adapters/paypal_adapter.py
from .base import PaymentAdapter, PaymentResult, PaymentStatus

class PayPalAdapter(PaymentAdapter):
    def validate_config(self):
        # Validate required config
        pass

    def get_provider_name(self):
        return "PayPal"

    def initialize_payment(self, amount, currency, reference, customer_email, metadata=None):
        # Initialize PayPal payment
        return PaymentResult(...)

    # ... implement other methods
```

### 2. Register in Factory

```python
# payments/services.py
class PaymentFactory:
    @staticmethod
    def create_paypal_service(config):
        adapter = PayPalAdapter(config=config)
        return PaymentService(adapter=adapter)
```

### 3. Use It

```python
service = PaymentFactory.create_paypal_service(config)
```

## API Reference

### PaymentService

Main service for payment operations.

**Methods:**
- `initialize_payment(...)` - Start payment
- `verify_payment(transaction_id)` - Check status
- `process_webhook(payload)` - Handle callback
- `refund_payment(...)` - Issue refund
- `switch_adapter(adapter)` - Change provider

### PaymentResult

Result object returned by all operations.

**Attributes:**
- `status: PaymentStatus` - Current status
- `transaction_id: str` - Transaction ID
- `reference: str` - Your order reference
- `amount: Decimal` - Payment amount
- `currency: str` - Currency code
- `redirect_url: str` - Payment page URL
- `message: str` - Status message

**Methods:**
- `is_successful()` - Check if paid
- `is_pending()` - Check if pending
- `is_failed()` - Check if failed

### PaymentStatus

Enum of payment statuses:
- `PENDING` - Awaiting customer
- `PROCESSING` - Being processed
- `SUCCESSFUL` - Completed
- `FAILED` - Failed
- `CANCELLED` - Cancelled
- `REFUNDED` - Refunded

## Documentation

See [PAYMENT_SYSTEM.md](../PAYMENT_SYSTEM.md) for detailed documentation including:
- Complete API reference
- Advanced usage patterns
- Security best practices
- Troubleshooting guide
- Django integration examples

## Examples

See [examples.py](examples.py) for:
- Using different providers
- Webhook handling
- Refund processing
- Django view integration
- Error handling
- And more...

## License

Part of the PlasRubber e-commerce platform.
