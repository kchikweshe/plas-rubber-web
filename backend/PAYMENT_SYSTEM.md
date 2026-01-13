# Payment System Documentation

## Overview

The PlasRubber payment system implements the **Adapter Pattern** to provide a flexible, testable payment integration that supports multiple payment providers (Paynow, Stripe, or any custom provider).

## Architecture

```
┌─────────────────────────────────────────────────┐
│           Payment Service                        │
│  (Business Logic - Provider Agnostic)           │
└──────────────────┬──────────────────────────────┘
                   │ Uses (Dependency Injection)
                   ▼
┌─────────────────────────────────────────────────┐
│        PaymentAdapter (Interface)                │
│  - initialize_payment()                          │
│  - verify_payment()                              │
│  - process_webhook()                             │
│  - refund_payment()                              │
└──────────────┬───────────────┬──────────────────┘
               │               │
       ┌───────▼──────┐ ┌─────▼──────┐
       │   Paynow     │ │   Stripe   │
       │   Adapter    │ │   Adapter  │
       └──────────────┘ └────────────┘
```

## Benefits

### 1. **Easy to Switch Providers**
Change payment provider with a single configuration change, no code changes required.

### 2. **Easy to Add New Providers**
Just implement the `PaymentAdapter` interface. No changes to existing code.

### 3. **Highly Testable**
Use mock adapters for unit testing. Test business logic independently of payment providers.

### 4. **Consistent API**
All payment providers use the same interface, making your code simpler.

### 5. **SOLID Principles**
- **S**ingle Responsibility: Each adapter handles one provider
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: All adapters are interchangeable
- **I**nterface Segregation: Clean, focused interface
- **D**ependency Inversion: Depends on abstractions, not concrete implementations

## Installation

### 1. Install Dependencies

```bash
# For Paynow (no additional dependencies needed)
pip install requests

# For Stripe
pip install stripe

# For testing
pip install pytest pytest-mock
```

### 2. Configure Settings

Add to your Django `settings.py`:

```python
# Payment Configuration
PAYMENT_PROVIDER = 'paynow'  # or 'stripe'

PAYMENT_CONFIG = {
    'paynow': {
        'integration_id': '12345',
        'integration_key': 'your-paynow-key',
        'return_url': 'https://yoursite.com/payment/return',
        'result_url': 'https://yoursite.com/payment/result',
        'sandbox': True  # Use False for production
    },
    'stripe': {
        'api_key': 'sk_test_your_stripe_secret_key',
        'public_key': 'pk_test_your_stripe_public_key',
        'webhook_secret': 'whsec_your_webhook_secret',
        'success_url': 'https://yoursite.com/payment/success?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url': 'https://yoursite.com/payment/cancel'
    }
}
```

## Usage

### Basic Usage

```python
from decimal import Decimal
from payments.services import PaymentService

# Create service (uses default provider from settings)
service = PaymentService()

# Initialize payment
result = service.initialize_payment(
    amount=Decimal('100.00'),
    currency='USD',
    reference='ORDER-123',
    customer_email='customer@example.com',
    description='PlasRubber Order #123'
)

if result.is_pending():
    # Redirect customer to payment page
    return redirect(result.redirect_url)
else:
    # Handle error
    return error_response(result.message)
```

### Using Specific Provider

```python
from payments.services import PaymentFactory

# Use Paynow
paynow_config = {
    'integration_id': '12345',
    'integration_key': 'your-key',
    'return_url': 'https://yoursite.com/return',
    'result_url': 'https://yoursite.com/result',
    'sandbox': True
}
service = PaymentFactory.create_paynow_service(paynow_config)

# Use Stripe
stripe_config = {
    'api_key': 'sk_test_123',
    'success_url': 'https://yoursite.com/success',
    'cancel_url': 'https://yoursite.com/cancel'
}
service = PaymentFactory.create_stripe_service(stripe_config)
```

### Verify Payment

```python
# After customer returns from payment
transaction_id = request.GET.get('transaction_id')
result = service.verify_payment(transaction_id)

if result.is_successful():
    # Update order status
    order.mark_as_paid()
else:
    # Handle failed payment
    order.mark_as_failed()
```

### Process Webhooks

```python
# In your webhook view
def payment_webhook(request):
    payload = {
        'raw_body': request.body,
        'signature': request.headers.get('X-Webhook-Signature'),
        'event_data': json.loads(request.body)
    }

    result = service.process_webhook(payload)

    if result.is_successful():
        # Update order
        order = Order.objects.get(reference=result.reference)
        order.mark_as_paid()

    return HttpResponse(status=200)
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
    amount=Decimal('50.00'),
    reason='Partial return'
)

if result.status == PaymentStatus.REFUNDED:
    # Update order
    order.mark_as_refunded()
```

### Switch Providers at Runtime

```python
from payments.adapters.paynow_adapter import PaynowAdapter
from payments.adapters.stripe_adapter import StripeAdapter

service = PaymentService()  # Starts with default

# Switch to Paynow
paynow = PaynowAdapter(config=paynow_config)
service.switch_adapter(paynow)

# Switch to Stripe
stripe = StripeAdapter(config=stripe_config)
service.switch_adapter(stripe)
```

## Testing

### Unit Tests

```python
from decimal import Decimal
from payments.adapters.base import PaymentAdapter, PaymentResult, PaymentStatus

class MockPaymentAdapter(PaymentAdapter):
    """Mock adapter for testing"""

    def validate_config(self):
        pass

    def get_provider_name(self):
        return "Mock"

    def initialize_payment(self, amount, currency, reference, customer_email, metadata=None):
        return PaymentResult(
            status=PaymentStatus.SUCCESSFUL,
            transaction_id='mock-123',
            reference=reference,
            amount=amount,
            currency=currency
        )

    # ... implement other methods

# Use in tests
from payments.services import PaymentService

def test_checkout_process():
    mock_adapter = MockPaymentAdapter()
    service = PaymentService(adapter=mock_adapter)

    result = service.initialize_payment(
        amount=Decimal('100.00'),
        currency='USD',
        reference='ORDER-123',
        customer_email='test@example.com'
    )

    assert result.is_successful()
    assert result.transaction_id == 'mock-123'
```

### Run Tests

```bash
# Run all payment tests
cd backend
python -m pytest payments/tests/ -v

# Run specific test file
python -m pytest payments/tests/test_adapters.py -v

# Run with coverage
python -m pytest payments/tests/ --cov=payments --cov-report=html
```

## Creating Custom Adapters

### Step 1: Implement the Interface

```python
from payments.adapters.base import PaymentAdapter, PaymentResult, PaymentStatus
from decimal import Decimal

class PayPalAdapter(PaymentAdapter):
    """PayPal payment adapter"""

    def validate_config(self):
        required = ['client_id', 'client_secret']
        for field in required:
            if field not in self.config:
                raise ValueError(f"PayPal adapter requires '{field}'")

    def get_provider_name(self):
        return "PayPal"

    def initialize_payment(self, amount, currency, reference, customer_email, metadata=None):
        # Initialize PayPal payment
        # Return PaymentResult
        pass

    def verify_payment(self, transaction_id):
        # Verify payment status
        pass

    def process_webhook(self, payload):
        # Process PayPal IPN
        pass

    def refund_payment(self, transaction_id, amount=None, reason=None):
        # Process refund
        pass
```

### Step 2: Register in Factory

```python
# In payments/services.py

class PaymentFactory:
    @staticmethod
    def create_paypal_service(config):
        adapter = PayPalAdapter(config=config)
        return PaymentService(adapter=adapter)
```

### Step 3: Use Your Adapter

```python
config = {
    'client_id': 'your-client-id',
    'client_secret': 'your-client-secret'
}
service = PaymentFactory.create_paypal_service(config)
```

## API Reference

### PaymentAdapter

Base interface all payment providers must implement.

**Methods:**

- `validate_config()` - Validate adapter configuration
- `get_provider_name()` -> str - Get provider name
- `initialize_payment(...)` -> PaymentResult - Start payment
- `verify_payment(transaction_id)` -> PaymentResult - Check status
- `process_webhook(payload)` -> PaymentResult - Handle webhook
- `refund_payment(...)` -> PaymentResult - Process refund

### PaymentResult

Standard result object returned by all adapters.

**Attributes:**

- `status: PaymentStatus` - Payment status
- `transaction_id: str` - Transaction identifier
- `reference: str` - Your order/payment reference
- `amount: Decimal` - Payment amount
- `currency: str` - Currency code
- `message: str` - Status message
- `redirect_url: str` - URL to redirect customer
- `provider_response: dict` - Raw provider response
- `metadata: dict` - Additional data

**Methods:**

- `is_successful()` -> bool
- `is_pending()` -> bool
- `is_failed()` -> bool

### PaymentStatus

Enum of possible payment statuses:

- `PENDING` - Payment initiated, awaiting customer action
- `PROCESSING` - Payment being processed
- `SUCCESSFUL` - Payment completed successfully
- `FAILED` - Payment failed
- `CANCELLED` - Payment cancelled by customer
- `REFUNDED` - Payment refunded

### PaymentService

Main service for payment operations.

**Constructor:**

```python
PaymentService(adapter: Optional[PaymentAdapter] = None)
```

**Methods:**

- `initialize_payment(...)` -> PaymentResult
- `verify_payment(transaction_id)` -> PaymentResult
- `process_webhook(payload)` -> PaymentResult
- `refund_payment(...)` -> PaymentResult
- `get_provider_name()` -> str
- `switch_adapter(adapter)` -> None

## Provider-Specific Notes

### Paynow

**Currencies:** Primarily USD (US Dollar)

**Sandbox Mode:** Set `sandbox: True` in config for testing

**Refunds:** Must be processed manually through Paynow dashboard

**Webhook Security:** Validates hash to prevent tampering

### Stripe

**Currencies:** 135+ currencies supported

**Test Mode:** Use test API keys (sk_test_...)

**Refunds:** Automated through API

**Webhook Security:** Validates signature using webhook secret

**Additional Setup:**
- Configure webhook endpoint in Stripe dashboard
- Add webhook secret to configuration

## Examples

### Complete Checkout Flow

```python
from django.shortcuts import render, redirect
from decimal import Decimal
from payments.services import PaymentService

def checkout(request):
    """Checkout page - show payment options"""
    order = get_order(request)
    return render(request, 'checkout.html', {'order': order})

def process_payment(request):
    """Initialize payment"""
    order = get_order(request)
    service = PaymentService()

    result = service.initialize_payment(
        amount=order.total,
        currency='USD',
        reference=f'ORDER-{order.id}',
        customer_email=order.customer_email,
        description=f'PlasRubber Order #{order.id}',
        metadata={
            'order_id': order.id,
            'customer_name': order.customer_name,
            'phone': order.customer_phone
        }
    )

    if result.is_pending():
        # Save transaction ID
        order.payment_transaction_id = result.transaction_id
        order.save()

        # Redirect to payment provider
        return redirect(result.redirect_url)
    else:
        # Show error
        return render(request, 'payment_error.html', {
            'error': result.message
        })

def payment_return(request):
    """Customer returns after payment"""
    transaction_id = request.GET.get('transaction_id')
    service = PaymentService()

    result = service.verify_payment(transaction_id)

    if result.is_successful():
        order = Order.objects.get(reference=result.reference)
        order.mark_as_paid()
        return redirect('order_success', order_id=order.id)
    else:
        return render(request, 'payment_failed.html', {
            'error': result.message
        })

def payment_webhook(request):
    """Webhook for payment notifications"""
    service = PaymentService()

    # For Paynow
    payload = dict(request.POST)

    # For Stripe
    # payload = {
    #     'raw_body': request.body,
    #     'signature': request.META.get('HTTP_STRIPE_SIGNATURE'),
    #     'event_data': json.loads(request.body)
    # }

    result = service.process_webhook(payload)

    if result.is_successful():
        order = Order.objects.get(reference=result.reference)
        if not order.is_paid:
            order.mark_as_paid()
            # Send confirmation email
            send_order_confirmation(order)

    return HttpResponse(status=200)
```

## Troubleshooting

### Payment Not Initializing

Check:
1. Configuration is correct (API keys, integration IDs)
2. Return/result URLs are accessible
3. Amount is valid (> 0)
4. Network connectivity to payment provider

### Webhook Not Working

Check:
1. Webhook URL is publicly accessible
2. Webhook signature/hash validation is correct
3. Provider dashboard has correct webhook URL configured
4. Check server logs for errors

### Tests Failing

Check:
1. All dependencies installed (`pip install -r requirements.txt`)
2. Mock adapters are properly configured
3. Network calls are mocked in unit tests

## Security Best Practices

1. **Never commit API keys** - Use environment variables
2. **Always validate webhooks** - Check signatures/hashes
3. **Use HTTPS** - For all payment URLs
4. **Validate amounts** - Server-side validation
5. **Log transactions** - Keep audit trail
6. **Handle PCI compliance** - Use hosted payment pages (Paynow, Stripe Checkout)
7. **Implement idempotency** - Handle duplicate webhooks gracefully

## Support

For issues or questions:
- Check the tests in `payments/tests/`
- Review adapter implementations in `payments/adapters/`
- Consult payment provider documentation

## License

Part of the PlasRubber e-commerce platform.
