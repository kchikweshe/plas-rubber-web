"""
Payment Service
Uses Dependency Injection to work with any payment adapter

Follows SOLID principles:
- Dependency Inversion: Depends on PaymentAdapter interface, not concrete implementations
- Single Responsibility: Only handles payment business logic
- Open/Closed: Can add new payment providers without modifying this service
"""
from typing import Optional, Dict, Any
from decimal import Decimal
from django.conf import settings

from .adapters.base import PaymentAdapter, PaymentResult, PaymentStatus
from .adapters.paynow_adapter import PaynowAdapter
from .adapters.stripe_adapter import StripeAdapter


class PaymentService:
    """
    Payment Service with Adapter Pattern

    Usage:
        # With default adapter (from settings)
        service = PaymentService()

        # With specific adapter
        paynow = PaynowAdapter(config={...})
        service = PaymentService(adapter=paynow)

        # Initialize payment
        result = service.initialize_payment(
            amount=Decimal('100.00'),
            currency='USD',
            reference='ORDER-123',
            customer_email='customer@example.com'
        )
    """

    def __init__(self, adapter: Optional[PaymentAdapter] = None):
        """
        Initialize payment service with adapter

        Args:
            adapter: Payment adapter to use (defaults to configured adapter)
        """
        if adapter:
            self.adapter = adapter
        else:
            self.adapter = self._get_default_adapter()

    def _get_default_adapter(self) -> PaymentAdapter:
        """
        Get default payment adapter from Django settings

        Settings should include:
        PAYMENT_PROVIDER = 'paynow'  # or 'stripe'
        PAYMENT_CONFIG = {
            'paynow': {...},
            'stripe': {...}
        }

        Returns:
            Configured payment adapter
        """
        provider = getattr(settings, 'PAYMENT_PROVIDER', 'paynow').lower()
        config = getattr(settings, 'PAYMENT_CONFIG', {})

        adapter_classes = {
            'paynow': PaynowAdapter,
            'stripe': StripeAdapter,
        }

        adapter_class = adapter_classes.get(provider)
        if not adapter_class:
            raise ValueError(f"Unknown payment provider: {provider}")

        provider_config = config.get(provider, {})
        return adapter_class(config=provider_config)

    def get_provider_name(self) -> str:
        """Get current payment provider name"""
        return self.adapter.get_provider_name()

    def initialize_payment(
        self,
        amount: Decimal,
        currency: str,
        reference: str,
        customer_email: str,
        description: Optional[str] = None,
        metadata: Optional[Dict[str, Any]] = None
    ) -> PaymentResult:
        """
        Initialize a payment transaction

        Args:
            amount: Payment amount
            currency: Currency code
            reference: Unique payment reference (e.g., order ID)
            customer_email: Customer's email address
            description: Payment description
            metadata: Additional metadata

        Returns:
            PaymentResult with transaction details and redirect URL
        """
        # Validate amount
        if amount <= 0:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message="Amount must be greater than zero"
            )

        # Build metadata
        payment_metadata = metadata or {}
        if description:
            payment_metadata['description'] = description

        return self.adapter.initialize_payment(
            amount=amount,
            currency=currency,
            reference=reference,
            customer_email=customer_email,
            metadata=payment_metadata
        )

    def verify_payment(self, transaction_id: str) -> PaymentResult:
        """
        Verify payment status

        Args:
            transaction_id: Transaction ID from payment provider

        Returns:
            PaymentResult with current payment status
        """
        return self.adapter.verify_payment(transaction_id)

    def process_webhook(self, payload: Dict[str, Any]) -> PaymentResult:
        """
        Process webhook callback from payment provider

        Args:
            payload: Webhook payload

        Returns:
            PaymentResult with transaction details
        """
        return self.adapter.process_webhook(payload)

    def refund_payment(
        self,
        transaction_id: str,
        amount: Optional[Decimal] = None,
        reason: Optional[str] = None
    ) -> PaymentResult:
        """
        Refund a payment (full or partial)

        Args:
            transaction_id: Original transaction ID
            amount: Refund amount (None for full refund)
            reason: Reason for refund

        Returns:
            PaymentResult with refund details
        """
        return self.adapter.refund_payment(
            transaction_id=transaction_id,
            amount=amount,
            reason=reason
        )

    def is_payment_successful(self, result: PaymentResult) -> bool:
        """
        Check if payment was successful

        Args:
            result: Payment result to check

        Returns:
            True if payment was successful
        """
        return result.is_successful()

    def switch_adapter(self, adapter: PaymentAdapter) -> None:
        """
        Switch to a different payment adapter at runtime

        Args:
            adapter: New payment adapter to use
        """
        self.adapter = adapter


class PaymentFactory:
    """
    Factory for creating payment service instances with different adapters
    """

    @staticmethod
    def create_paynow_service(config: Dict[str, Any]) -> PaymentService:
        """
        Create payment service with Paynow adapter

        Args:
            config: Paynow configuration

        Returns:
            PaymentService configured with Paynow
        """
        adapter = PaynowAdapter(config=config)
        return PaymentService(adapter=adapter)

    @staticmethod
    def create_stripe_service(config: Dict[str, Any]) -> PaymentService:
        """
        Create payment service with Stripe adapter

        Args:
            config: Stripe configuration

        Returns:
            PaymentService configured with Stripe
        """
        adapter = StripeAdapter(config=config)
        return PaymentService(adapter=adapter)

    @staticmethod
    def create_service(provider: str, config: Dict[str, Any]) -> PaymentService:
        """
        Create payment service for any provider

        Args:
            provider: Provider name ('paynow' or 'stripe')
            config: Provider configuration

        Returns:
            PaymentService configured with specified provider
        """
        if provider.lower() == 'paynow':
            return PaymentFactory.create_paynow_service(config)
        elif provider.lower() == 'stripe':
            return PaymentFactory.create_stripe_service(config)
        else:
            raise ValueError(f"Unknown payment provider: {provider}")
