"""
Base Payment Adapter Interface
Follows SOLID principles - Interface Segregation and Dependency Inversion
"""
from abc import ABC, abstractmethod
from dataclasses import dataclass
from enum import Enum
from typing import Optional, Dict, Any
from decimal import Decimal


class PaymentStatus(Enum):
    """Payment transaction status"""
    PENDING = "pending"
    PROCESSING = "processing"
    SUCCESSFUL = "successful"
    FAILED = "failed"
    CANCELLED = "cancelled"
    REFUNDED = "refunded"


@dataclass
class PaymentResult:
    """
    Standardized payment result across all adapters
    This ensures consistency regardless of payment provider
    """
    status: PaymentStatus
    transaction_id: Optional[str] = None
    reference: Optional[str] = None
    amount: Optional[Decimal] = None
    currency: str = "USD"
    message: Optional[str] = None
    provider_response: Optional[Dict[str, Any]] = None
    redirect_url: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None

    def is_successful(self) -> bool:
        """Check if payment was successful"""
        return self.status == PaymentStatus.SUCCESSFUL

    def is_pending(self) -> bool:
        """Check if payment is pending"""
        return self.status in [PaymentStatus.PENDING, PaymentStatus.PROCESSING]

    def is_failed(self) -> bool:
        """Check if payment failed"""
        return self.status == PaymentStatus.FAILED


class PaymentAdapter(ABC):
    """
    Abstract Payment Adapter Interface

    All payment providers must implement this interface.
    This follows the Adapter Pattern - converts different payment provider
    APIs into a common interface.

    Benefits:
    - Easy to add new payment providers
    - Easy to switch between providers
    - Testable with mock adapters
    - Consistent API across providers
    """

    def __init__(self, config: Optional[Dict[str, Any]] = None):
        """
        Initialize adapter with configuration

        Args:
            config: Provider-specific configuration (API keys, endpoints, etc.)
        """
        self.config = config or {}
        self.validate_config()

    @abstractmethod
    def validate_config(self) -> None:
        """
        Validate adapter configuration
        Should raise ValueError if configuration is invalid
        """
        pass

    @abstractmethod
    def initialize_payment(
        self,
        amount: Decimal,
        currency: str,
        reference: str,
        customer_email: str,
        metadata: Optional[Dict[str, Any]] = None
    ) -> PaymentResult:
        """
        Initialize a payment transaction

        Args:
            amount: Payment amount
            currency: Currency code (USD, ZWL, etc.)
            reference: Unique payment reference
            customer_email: Customer's email address
            metadata: Additional data (order_id, customer_name, etc.)

        Returns:
            PaymentResult with transaction details
        """
        pass

    @abstractmethod
    def verify_payment(self, transaction_id: str) -> PaymentResult:
        """
        Verify payment status

        Args:
            transaction_id: Transaction identifier from payment provider

        Returns:
            PaymentResult with current status
        """
        pass

    @abstractmethod
    def process_webhook(self, payload: Dict[str, Any]) -> PaymentResult:
        """
        Process webhook callback from payment provider

        Args:
            payload: Webhook payload from provider

        Returns:
            PaymentResult with transaction details
        """
        pass

    @abstractmethod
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
        pass

    @abstractmethod
    def get_provider_name(self) -> str:
        """
        Get payment provider name

        Returns:
            Provider name (e.g., "Paynow", "Stripe")
        """
        pass

    def __str__(self) -> str:
        return f"{self.get_provider_name()} Payment Adapter"
