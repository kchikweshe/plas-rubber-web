"""
Payment System Usage Examples
Demonstrates how to use the payment adapters and service
"""
from decimal import Decimal
from payments.services import PaymentService, PaymentFactory
from payments.adapters.paynow_adapter import PaynowAdapter
from payments.adapters.stripe_adapter import StripeAdapter


# ============================================================================
# EXAMPLE 1: Using Default Provider from Settings
# ============================================================================

def example_default_provider():
    """Use default payment provider configured in Django settings"""

    # Create service with default provider
    service = PaymentService()

    print(f"Using provider: {service.get_provider_name()}")

    # Initialize payment
    result = service.initialize_payment(
        amount=Decimal('100.00'),
        currency='USD',
        reference='ORDER-123',
        customer_email='customer@example.com',
        description='PlasRubber Order #123'
    )

    if result.is_pending():
        print(f"Payment initialized!")
        print(f"Redirect customer to: {result.redirect_url}")
        print(f"Transaction ID: {result.transaction_id}")
    else:
        print(f"Payment failed: {result.message}")


# ============================================================================
# EXAMPLE 2: Using Paynow Explicitly
# ============================================================================

def example_paynow():
    """Use Paynow payment gateway"""

    # Configure Paynow
    paynow_config = {
        'integration_id': '12345',
        'integration_key': 'your-integration-key',
        'return_url': 'https://yoursite.com/payment/return',
        'result_url': 'https://yoursite.com/payment/result',
        'sandbox': True  # Use sandbox for testing
    }

    # Create service with Paynow
    service = PaymentFactory.create_paynow_service(paynow_config)

    # Initialize payment
    result = service.initialize_payment(
        amount=Decimal('250.00'),
        currency='USD',
        reference='ORDER-456',
        customer_email='customer@example.com',
        description='Premium Product Bundle',
        metadata={
            'customer_name': 'John Doe',
            'phone': '+263771234567',
            'order_items': 'Product A, Product B'
        }
    )

    if result.is_pending():
        # Customer should be redirected to Paynow
        return result.redirect_url
    else:
        # Handle error
        return f"Error: {result.message}"


# ============================================================================
# EXAMPLE 3: Using Stripe Explicitly
# ============================================================================

def example_stripe():
    """Use Stripe payment gateway"""

    # Configure Stripe
    stripe_config = {
        'api_key': 'sk_test_your_secret_key',
        'public_key': 'pk_test_your_public_key',
        'webhook_secret': 'whsec_your_webhook_secret',
        'success_url': 'https://yoursite.com/payment/success?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url': 'https://yoursite.com/payment/cancel'
    }

    # Create service with Stripe
    service = PaymentFactory.create_stripe_service(stripe_config)

    # Initialize payment
    result = service.initialize_payment(
        amount=Decimal('350.00'),
        currency='USD',
        reference='ORDER-789',
        customer_email='customer@example.com',
        description='Industrial Supplies Order',
        metadata={
            'order_id': '789',
            'customer_id': 'CUST-123'
        }
    )

    if result.is_pending():
        # Customer should be redirected to Stripe Checkout
        return result.redirect_url
    else:
        return f"Error: {result.message}"


# ============================================================================
# EXAMPLE 4: Verify Payment Status
# ============================================================================

def example_verify_payment():
    """Verify payment after customer returns"""

    service = PaymentService()

    # Transaction ID from query parameter or database
    transaction_id = 'tx_1234567890'

    # Verify payment
    result = service.verify_payment(transaction_id)

    if result.is_successful():
        print("Payment successful!")
        print(f"Reference: {result.reference}")
        print(f"Amount: {result.amount} {result.currency}")

        # Update order status in database
        # order = Order.objects.get(reference=result.reference)
        # order.mark_as_paid()

    elif result.is_pending():
        print("Payment still pending...")

    else:
        print(f"Payment failed: {result.message}")


# ============================================================================
# EXAMPLE 5: Process Webhook
# ============================================================================

def example_webhook_paynow(request_data):
    """Process Paynow webhook callback"""

    service = PaymentService()

    # Paynow sends data as POST parameters
    payload = request_data  # dict of POST data

    result = service.process_webhook(payload)

    if result.is_successful():
        print(f"Payment confirmed via webhook!")
        print(f"Reference: {result.reference}")
        print(f"Transaction: {result.transaction_id}")

        # Update order
        # order = Order.objects.get(reference=result.reference)
        # if not order.is_paid:
        #     order.mark_as_paid()
        #     send_confirmation_email(order)

    return True  # Always return success to webhook


def example_webhook_stripe(request_body, signature):
    """Process Stripe webhook"""

    service = PaymentService()

    payload = {
        'raw_body': request_body,
        'signature': signature,
        'event_data': {}  # Parsed JSON
    }

    result = service.process_webhook(payload)

    if result.is_successful():
        # Handle successful payment
        pass

    return True


# ============================================================================
# EXAMPLE 6: Refund Payment
# ============================================================================

def example_refund_full():
    """Issue full refund"""

    service = PaymentService()

    # Full refund
    result = service.refund_payment(
        transaction_id='tx_1234567890',
        reason='Customer request'
    )

    if result.status.value == 'refunded':
        print("Refund successful!")
        # Update order status
        # order.mark_as_refunded()
    else:
        print(f"Refund status: {result.message}")


def example_refund_partial():
    """Issue partial refund"""

    service = PaymentService()

    # Partial refund
    result = service.refund_payment(
        transaction_id='tx_1234567890',
        amount=Decimal('50.00'),
        reason='Partial return - 1 item returned'
    )

    if result.status.value == 'refunded':
        print(f"Refunded {result.amount} {result.currency}")
        # Update order
        # order.add_refund(result.amount)


# ============================================================================
# EXAMPLE 7: Switch Providers at Runtime
# ============================================================================

def example_switch_providers():
    """Switch between payment providers dynamically"""

    # Start with default
    service = PaymentService()
    print(f"Current provider: {service.get_provider_name()}")

    # Try payment with Paynow
    paynow_config = {
        'integration_id': '12345',
        'integration_key': 'key',
        'return_url': 'https://site.com/return',
        'result_url': 'https://site.com/result',
        'sandbox': True
    }
    paynow = PaynowAdapter(config=paynow_config)
    service.switch_adapter(paynow)
    print(f"Switched to: {service.get_provider_name()}")

    # If Paynow fails, switch to Stripe
    stripe_config = {
        'api_key': 'sk_test_123',
        'success_url': 'https://site.com/success',
        'cancel_url': 'https://site.com/cancel'
    }
    stripe = StripeAdapter(config=stripe_config)
    service.switch_adapter(stripe)
    print(f"Switched to: {service.get_provider_name()}")


# ============================================================================
# EXAMPLE 8: Using Multiple Services Simultaneously
# ============================================================================

def example_multiple_services():
    """Use multiple payment providers at the same time"""

    # Configure both providers
    paynow_config = {...}
    stripe_config = {...}

    # Create separate service instances
    paynow_service = PaymentFactory.create_paynow_service(paynow_config)
    stripe_service = PaymentFactory.create_stripe_service(stripe_config)

    # Let customer choose provider
    customer_choice = 'paynow'  # From form selection

    if customer_choice == 'paynow':
        service = paynow_service
    else:
        service = stripe_service

    # Initialize payment with chosen provider
    result = service.initialize_payment(
        amount=Decimal('100.00'),
        currency='USD',
        reference='ORDER-123',
        customer_email='customer@example.com'
    )

    return result.redirect_url


# ============================================================================
# EXAMPLE 9: Complete Django View Integration
# ============================================================================

def example_django_views():
    """Example Django views for payment processing"""

    # views.py
    """
    from django.shortcuts import render, redirect
    from django.http import HttpResponse
    from decimal import Decimal
    from payments.services import PaymentService

    def checkout(request, order_id):
        '''Checkout page'''
        order = Order.objects.get(id=order_id)
        return render(request, 'checkout.html', {'order': order})

    def process_payment(request, order_id):
        '''Initialize payment'''
        order = Order.objects.get(id=order_id)
        service = PaymentService()

        result = service.initialize_payment(
            amount=order.total,
            currency='USD',
            reference=f'ORDER-{order.id}',
            customer_email=order.customer_email,
            description=f'Order #{order.id}'
        )

        if result.is_pending():
            order.payment_transaction_id = result.transaction_id
            order.save()
            return redirect(result.redirect_url)
        else:
            return render(request, 'payment_error.html', {
                'error': result.message
            })

    def payment_return(request):
        '''Customer returns after payment'''
        transaction_id = request.GET.get('transaction_id')
        service = PaymentService()

        result = service.verify_payment(transaction_id)

        if result.is_successful():
            order = Order.objects.get(
                payment_transaction_id=transaction_id
            )
            order.mark_as_paid()
            return redirect('order_success', order_id=order.id)
        else:
            return render(request, 'payment_failed.html')

    def payment_webhook(request):
        '''Webhook endpoint'''
        service = PaymentService()
        payload = dict(request.POST)  # For Paynow

        result = service.process_webhook(payload)

        if result.is_successful():
            order = Order.objects.get(reference=result.reference)
            if not order.is_paid:
                order.mark_as_paid()

        return HttpResponse(status=200)
    """


# ============================================================================
# Run Examples
# ============================================================================

if __name__ == '__main__':
    print("Payment System Examples")
    print("=" * 60)

    # Run examples (comment out as needed)
    # example_default_provider()
    # example_paynow()
    # example_stripe()
    # example_verify_payment()
    # example_switch_providers()

    print("\nSee the examples.py file for more usage patterns")
