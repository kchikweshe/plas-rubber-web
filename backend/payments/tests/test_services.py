"""
Unit Tests for Payment Service
Tests Dependency Injection and Service Layer
"""
import unittest
from unittest.mock import Mock, patch
from decimal import Decimal

from payments.services import PaymentService, PaymentFactory
from payments.adapters.base import PaymentAdapter, PaymentResult, PaymentStatus


class MockPaymentAdapter(PaymentAdapter):
    """Mock adapter for testing service"""

    def __init__(self, config=None):
        self.config = config or {}
        self.initialize_called = False
        self.verify_called = False
        self.webhook_called = False
        self.refund_called = False

    def validate_config(self):
        pass

    def get_provider_name(self):
        return "Mock Provider"

    def initialize_payment(self, amount, currency, reference, customer_email, metadata=None):
        self.initialize_called = True
        self.last_amount = amount
        self.last_reference = reference
        return PaymentResult(
            status=PaymentStatus.PENDING,
            transaction_id='mock-tx-123',
            reference=reference,
            amount=amount,
            currency=currency,
            redirect_url='https://mock-payment.com/pay/123',
            message="Mock payment initialized"
        )

    def verify_payment(self, transaction_id):
        self.verify_called = True
        self.last_transaction_id = transaction_id
        return PaymentResult(
            status=PaymentStatus.SUCCESSFUL,
            transaction_id=transaction_id,
            amount=Decimal('100.00'),
            currency='USD'
        )

    def process_webhook(self, payload):
        self.webhook_called = True
        self.last_payload = payload
        return PaymentResult(
            status=PaymentStatus.SUCCESSFUL,
            transaction_id='mock-tx-123',
            reference='ORDER-123'
        )

    def refund_payment(self, transaction_id, amount=None, reason=None):
        self.refund_called = True
        self.last_refund_amount = amount
        self.last_refund_reason = reason
        return PaymentResult(
            status=PaymentStatus.REFUNDED,
            transaction_id=transaction_id,
            amount=amount or Decimal('100.00')
        )


class TestPaymentService(unittest.TestCase):
    """Test Payment Service with dependency injection"""

    def setUp(self):
        """Set up test fixtures"""
        self.mock_adapter = MockPaymentAdapter()
        self.service = PaymentService(adapter=self.mock_adapter)

    def test_service_uses_injected_adapter(self):
        """Test that service uses the injected adapter"""
        self.assertEqual(self.service.get_provider_name(), "Mock Provider")

    def test_initialize_payment(self):
        """Test payment initialization through service"""
        result = self.service.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com',
            description='Test order'
        )

        # Verify adapter was called
        self.assertTrue(self.mock_adapter.initialize_called)
        self.assertEqual(self.mock_adapter.last_amount, Decimal('100.00'))
        self.assertEqual(self.mock_adapter.last_reference, 'ORDER-123')

        # Verify result
        self.assertEqual(result.status, PaymentStatus.PENDING)
        self.assertIsNotNone(result.redirect_url)

    def test_initialize_payment_zero_amount(self):
        """Test that zero amount is rejected"""
        result = self.service.initialize_payment(
            amount=Decimal('0.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.FAILED)
        self.assertIn('greater than zero', result.message)
        self.assertFalse(self.mock_adapter.initialize_called)

    def test_initialize_payment_negative_amount(self):
        """Test that negative amount is rejected"""
        result = self.service.initialize_payment(
            amount=Decimal('-10.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.FAILED)
        self.assertFalse(self.mock_adapter.initialize_called)

    def test_verify_payment(self):
        """Test payment verification"""
        result = self.service.verify_payment('mock-tx-123')

        self.assertTrue(self.mock_adapter.verify_called)
        self.assertEqual(self.mock_adapter.last_transaction_id, 'mock-tx-123')
        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)

    def test_process_webhook(self):
        """Test webhook processing"""
        payload = {'transaction_id': 'mock-tx-123', 'status': 'completed'}
        result = self.service.process_webhook(payload)

        self.assertTrue(self.mock_adapter.webhook_called)
        self.assertEqual(self.mock_adapter.last_payload, payload)
        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)

    def test_refund_payment(self):
        """Test payment refund"""
        result = self.service.refund_payment(
            transaction_id='mock-tx-123',
            amount=Decimal('50.00'),
            reason='Customer request'
        )

        self.assertTrue(self.mock_adapter.refund_called)
        self.assertEqual(self.mock_adapter.last_refund_amount, Decimal('50.00'))
        self.assertEqual(self.mock_adapter.last_refund_reason, 'Customer request')
        self.assertEqual(result.status, PaymentStatus.REFUNDED)

    def test_is_payment_successful(self):
        """Test payment success check"""
        successful_result = PaymentResult(status=PaymentStatus.SUCCESSFUL)
        failed_result = PaymentResult(status=PaymentStatus.FAILED)

        self.assertTrue(self.service.is_payment_successful(successful_result))
        self.assertFalse(self.service.is_payment_successful(failed_result))

    def test_switch_adapter(self):
        """Test switching adapters at runtime"""
        self.assertEqual(self.service.get_provider_name(), "Mock Provider")

        # Create a different mock adapter
        new_adapter = MockPaymentAdapter()
        new_adapter.get_provider_name = lambda: "New Provider"

        # Switch adapter
        self.service.switch_adapter(new_adapter)

        self.assertEqual(self.service.get_provider_name(), "New Provider")


class TestPaymentFactory(unittest.TestCase):
    """Test Payment Factory"""

    @patch('payments.services.PaynowAdapter')
    def test_create_paynow_service(self, mock_paynow_class):
        """Test creating Paynow service via factory"""
        config = {
            'integration_id': '12345',
            'integration_key': 'test-key',
            'return_url': 'https://example.com/return',
            'result_url': 'https://example.com/result'
        }

        service = PaymentFactory.create_paynow_service(config)

        self.assertIsInstance(service, PaymentService)
        mock_paynow_class.assert_called_once_with(config=config)

    @patch('payments.services.StripeAdapter')
    def test_create_stripe_service(self, mock_stripe_class):
        """Test creating Stripe service via factory"""
        config = {
            'api_key': 'sk_test_1234',
            'success_url': 'https://example.com/success',
            'cancel_url': 'https://example.com/cancel'
        }

        service = PaymentFactory.create_stripe_service(config)

        self.assertIsInstance(service, PaymentService)
        mock_stripe_class.assert_called_once_with(config=config)

    @patch('payments.services.PaynowAdapter')
    @patch('payments.services.StripeAdapter')
    def test_create_service_dynamic(self, mock_stripe_class, mock_paynow_class):
        """Test creating service dynamically by provider name"""
        paynow_config = {'integration_id': '12345'}
        stripe_config = {'api_key': 'sk_test_1234'}

        # Test Paynow
        service1 = PaymentFactory.create_service('paynow', paynow_config)
        self.assertIsInstance(service1, PaymentService)
        mock_paynow_class.assert_called_with(config=paynow_config)

        # Test Stripe
        service2 = PaymentFactory.create_service('stripe', stripe_config)
        self.assertIsInstance(service2, PaymentService)
        mock_stripe_class.assert_called_with(config=stripe_config)

    def test_create_service_unknown_provider(self):
        """Test that unknown provider raises error"""
        with self.assertRaises(ValueError) as context:
            PaymentFactory.create_service('unknown', {})

        self.assertIn('Unknown payment provider', str(context.exception))


class TestPaymentServiceIntegration(unittest.TestCase):
    """Integration tests with multiple adapters"""

    def test_switch_between_providers(self):
        """Test switching between different payment providers"""
        # Start with Paynow
        paynow_adapter = MockPaymentAdapter()
        paynow_adapter.get_provider_name = lambda: "Paynow"

        service = PaymentService(adapter=paynow_adapter)
        self.assertEqual(service.get_provider_name(), "Paynow")

        # Initialize payment with Paynow
        result1 = service.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-1',
            customer_email='test@example.com'
        )
        self.assertTrue(paynow_adapter.initialize_called)

        # Switch to Stripe
        stripe_adapter = MockPaymentAdapter()
        stripe_adapter.get_provider_name = lambda: "Stripe"

        service.switch_adapter(stripe_adapter)
        self.assertEqual(service.get_provider_name(), "Stripe")

        # Initialize payment with Stripe
        result2 = service.initialize_payment(
            amount=Decimal('200.00'),
            currency='USD',
            reference='ORDER-2',
            customer_email='test@example.com'
        )
        self.assertTrue(stripe_adapter.initialize_called)

    def test_multiple_service_instances(self):
        """Test using multiple service instances simultaneously"""
        paynow_adapter = MockPaymentAdapter()
        paynow_adapter.get_provider_name = lambda: "Paynow"

        stripe_adapter = MockPaymentAdapter()
        stripe_adapter.get_provider_name = lambda: "Stripe"

        paynow_service = PaymentService(adapter=paynow_adapter)
        stripe_service = PaymentService(adapter=stripe_adapter)

        # Both services should work independently
        self.assertEqual(paynow_service.get_provider_name(), "Paynow")
        self.assertEqual(stripe_service.get_provider_name(), "Stripe")

        # Use Paynow
        paynow_result = paynow_service.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-1',
            customer_email='test@example.com'
        )
        self.assertTrue(paynow_adapter.initialize_called)
        self.assertFalse(stripe_adapter.initialize_called)

        # Use Stripe
        stripe_result = stripe_service.initialize_payment(
            amount=Decimal('200.00'),
            currency='USD',
            reference='ORDER-2',
            customer_email='test@example.com'
        )
        self.assertTrue(stripe_adapter.initialize_called)


if __name__ == '__main__':
    unittest.main()
