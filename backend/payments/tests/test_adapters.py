"""
Unit Tests for Payment Adapters
Tests the Adapter Pattern implementation
"""
import unittest
from unittest.mock import Mock, patch, MagicMock
from decimal import Decimal

from payments.adapters.base import PaymentAdapter, PaymentResult, PaymentStatus
from payments.adapters.paynow_adapter import PaynowAdapter
from payments.adapters.stripe_adapter import StripeAdapter


class TestPaymentResult(unittest.TestCase):
    """Test PaymentResult data class"""

    def test_is_successful(self):
        result = PaymentResult(status=PaymentStatus.SUCCESSFUL)
        self.assertTrue(result.is_successful())

        result = PaymentResult(status=PaymentStatus.FAILED)
        self.assertFalse(result.is_successful())

    def test_is_pending(self):
        result = PaymentResult(status=PaymentStatus.PENDING)
        self.assertTrue(result.is_pending())

        result = PaymentResult(status=PaymentStatus.PROCESSING)
        self.assertTrue(result.is_pending())

        result = PaymentResult(status=PaymentStatus.SUCCESSFUL)
        self.assertFalse(result.is_pending())

    def test_is_failed(self):
        result = PaymentResult(status=PaymentStatus.FAILED)
        self.assertTrue(result.is_failed())

        result = PaymentResult(status=PaymentStatus.SUCCESSFUL)
        self.assertFalse(result.is_failed())


class TestPaynowAdapter(unittest.TestCase):
    """Test Paynow payment adapter"""

    def setUp(self):
        """Set up test fixtures"""
        self.config = {
            'integration_id': '12345',
            'integration_key': 'test-key-1234567890',
            'return_url': 'https://example.com/return',
            'result_url': 'https://example.com/result',
            'sandbox': True
        }

    def test_validate_config_success(self):
        """Test successful config validation"""
        adapter = PaynowAdapter(config=self.config)
        self.assertEqual(adapter.get_provider_name(), "Paynow")

    def test_validate_config_missing_fields(self):
        """Test config validation with missing fields"""
        incomplete_config = {'integration_id': '12345'}

        with self.assertRaises(ValueError) as context:
            PaynowAdapter(config=incomplete_config)

        self.assertIn('integration_key', str(context.exception))

    def test_generate_hash(self):
        """Test hash generation"""
        adapter = PaynowAdapter(config=self.config)

        data = {
            'id': '12345',
            'reference': 'ORDER-123',
            'amount': '100.00'
        }

        hash_result = adapter._generate_hash(data)
        self.assertIsInstance(hash_result, str)
        self.assertEqual(len(hash_result), 128)  # SHA512 produces 128 hex characters

    def test_parse_paynow_response(self):
        """Test parsing Paynow response"""
        adapter = PaynowAdapter(config=self.config)

        response_text = """status=Ok
browserurl=https://paynow.co.zw/payment/12345
pollurl=https://paynow.co.zw/interface/poll/12345"""

        result = adapter._parse_paynow_response(response_text)

        self.assertEqual(result['status'], 'Ok')
        self.assertIn('browserurl', result)
        self.assertIn('pollurl', result)

    def test_map_paynow_status(self):
        """Test status mapping"""
        adapter = PaynowAdapter(config=self.config)

        self.assertEqual(
            adapter._map_paynow_status('Paid'),
            PaymentStatus.SUCCESSFUL
        )
        self.assertEqual(
            adapter._map_paynow_status('Created'),
            PaymentStatus.PENDING
        )
        self.assertEqual(
            adapter._map_paynow_status('Cancelled'),
            PaymentStatus.CANCELLED
        )

    @patch('payments.adapters.paynow_adapter.requests.post')
    def test_initialize_payment_success(self, mock_post):
        """Test successful payment initialization"""
        adapter = PaynowAdapter(config=self.config)

        # Mock Paynow API response
        mock_response = Mock()
        mock_response.text = """status=Ok
browserurl=https://paynow.co.zw/payment/12345
pollurl=https://paynow.co.zw/interface/poll/12345"""
        mock_post.return_value = mock_response

        result = adapter.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.PENDING)
        self.assertIsNotNone(result.redirect_url)
        self.assertEqual(result.reference, 'ORDER-123')

    @patch('payments.adapters.paynow_adapter.requests.post')
    def test_initialize_payment_failure(self, mock_post):
        """Test failed payment initialization"""
        adapter = PaynowAdapter(config=self.config)

        # Mock Paynow error response
        mock_response = Mock()
        mock_response.text = """status=Error
error=Invalid integration key"""
        mock_post.return_value = mock_response

        result = adapter.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.FAILED)
        self.assertIn('Invalid integration key', result.message)

    @patch('payments.adapters.paynow_adapter.requests.get')
    def test_verify_payment(self, mock_get):
        """Test payment verification"""
        adapter = PaynowAdapter(config=self.config)

        # Mock poll response
        mock_response = Mock()
        mock_response.text = """reference=ORDER-123
paynowreference=12345
amount=100.00
status=Paid"""
        mock_get.return_value = mock_response

        result = adapter.verify_payment('https://paynow.co.zw/interface/poll/12345')

        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)
        self.assertEqual(result.reference, 'ORDER-123')


class TestStripeAdapter(unittest.TestCase):
    """Test Stripe payment adapter"""

    def setUp(self):
        """Set up test fixtures"""
        self.config = {
            'api_key': 'sk_test_1234567890',
            'public_key': 'pk_test_1234567890',
            'success_url': 'https://example.com/success',
            'cancel_url': 'https://example.com/cancel'
        }

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_validate_config_success(self, mock_stripe):
        """Test successful config validation"""
        adapter = StripeAdapter(config=self.config)
        self.assertEqual(adapter.get_provider_name(), "Stripe")

    def test_validate_config_missing_api_key(self):
        """Test config validation with missing API key"""
        incomplete_config = {'public_key': 'pk_test_1234'}

        with self.assertRaises(ValueError) as context:
            StripeAdapter(config=incomplete_config)

        self.assertIn('api_key', str(context.exception))

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_convert_to_cents(self, mock_stripe):
        """Test amount conversion to cents"""
        adapter = StripeAdapter(config=self.config)

        self.assertEqual(adapter._convert_to_cents(Decimal('100.00')), 10000)
        self.assertEqual(adapter._convert_to_cents(Decimal('15.50')), 1550)
        self.assertEqual(adapter._convert_to_cents(Decimal('0.99')), 99)

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_convert_from_cents(self, mock_stripe):
        """Test amount conversion from cents"""
        adapter = StripeAdapter(config=self.config)

        self.assertEqual(adapter._convert_from_cents(10000), Decimal('100.00'))
        self.assertEqual(adapter._convert_from_cents(1550), Decimal('15.50'))
        self.assertEqual(adapter._convert_from_cents(99), Decimal('0.99'))

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_map_stripe_status(self, mock_stripe):
        """Test Stripe status mapping"""
        adapter = StripeAdapter(config=self.config)

        self.assertEqual(
            adapter._map_stripe_status('succeeded'),
            PaymentStatus.SUCCESSFUL
        )
        self.assertEqual(
            adapter._map_stripe_status('pending'),
            PaymentStatus.PENDING
        )
        self.assertEqual(
            adapter._map_stripe_status('canceled'),
            PaymentStatus.CANCELLED
        )

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_initialize_payment_success(self, mock_stripe):
        """Test successful Stripe payment initialization"""
        adapter = StripeAdapter(config=self.config)

        # Mock Stripe session
        mock_session = Mock()
        mock_session.id = 'cs_test_1234567890'
        mock_session.url = 'https://checkout.stripe.com/pay/cs_test_1234567890'
        mock_stripe.checkout.Session.create.return_value = mock_session

        result = adapter.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.PENDING)
        self.assertIsNotNone(result.redirect_url)
        self.assertEqual(result.transaction_id, 'cs_test_1234567890')

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_verify_payment_checkout_session(self, mock_stripe):
        """Test verifying Stripe checkout session"""
        adapter = StripeAdapter(config=self.config)

        # Mock session retrieval
        mock_session = Mock()
        mock_session.id = 'cs_test_1234567890'
        mock_session.client_reference_id = 'ORDER-123'
        mock_session.amount_total = 10000
        mock_session.currency = 'usd'
        mock_session.payment_intent = 'pi_test_1234567890'

        mock_payment_intent = Mock()
        mock_payment_intent.status = 'succeeded'

        mock_stripe.checkout.Session.retrieve.return_value = mock_session
        mock_stripe.PaymentIntent.retrieve.return_value = mock_payment_intent

        result = adapter.verify_payment('cs_test_1234567890')

        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)
        self.assertEqual(result.reference, 'ORDER-123')

    @patch('payments.adapters.stripe_adapter.stripe')
    def test_process_webhook(self, mock_stripe):
        """Test webhook processing"""
        adapter = StripeAdapter(config=self.config)

        webhook_payload = {
            'type': 'checkout.session.completed',
            'data': {
                'object': {
                    'id': 'cs_test_1234567890',
                    'client_reference_id': 'ORDER-123',
                    'amount_total': 10000,
                    'currency': 'usd'
                }
            }
        }

        result = adapter.process_webhook(webhook_payload)

        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)
        self.assertEqual(result.reference, 'ORDER-123')
        self.assertEqual(result.amount, Decimal('100.00'))


class TestMockAdapter(unittest.TestCase):
    """Test creating a mock adapter for testing"""

    def test_mock_adapter(self):
        """Test that we can create a mock adapter for testing"""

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
                    currency=currency,
                    message="Mock payment successful"
                )

            def verify_payment(self, transaction_id):
                return PaymentResult(
                    status=PaymentStatus.SUCCESSFUL,
                    transaction_id=transaction_id
                )

            def process_webhook(self, payload):
                return PaymentResult(status=PaymentStatus.SUCCESSFUL)

            def refund_payment(self, transaction_id, amount=None, reason=None):
                return PaymentResult(
                    status=PaymentStatus.REFUNDED,
                    transaction_id=transaction_id,
                    amount=amount
                )

        # Create and use mock adapter
        mock_adapter = MockPaymentAdapter()
        result = mock_adapter.initialize_payment(
            amount=Decimal('50.00'),
            currency='USD',
            reference='TEST-123',
            customer_email='test@example.com'
        )

        self.assertEqual(result.status, PaymentStatus.SUCCESSFUL)
        self.assertEqual(result.transaction_id, 'mock-123')
        self.assertEqual(result.reference, 'TEST-123')


if __name__ == '__main__':
    unittest.main()
