"""
Paynow Payment Adapter
Adapts Paynow Zimbabwe payment gateway to our standard interface
"""
import hashlib
import requests
from typing import Dict, Any, Optional
from decimal import Decimal
from urllib.parse import urlencode

from .base import PaymentAdapter, PaymentResult, PaymentStatus


class PaynowAdapter(PaymentAdapter):
    """
    Paynow Zimbabwe Payment Gateway Adapter

    Configuration required:
    - integration_id: Paynow integration ID
    - integration_key: Paynow integration key
    - return_url: URL to redirect after payment
    - result_url: URL for payment notifications
    - sandbox: Whether to use sandbox mode (default: False)
    """

    PAYNOW_INITIATE_URL = "https://www.paynow.co.zw/interface/initiatetransaction"
    PAYNOW_SANDBOX_URL = "https://sandbox.paynow.co.zw/interface/initiatetransaction"

    def validate_config(self) -> None:
        """Validate Paynow configuration"""
        required_fields = ['integration_id', 'integration_key', 'return_url', 'result_url']

        for field in required_fields:
            if field not in self.config:
                raise ValueError(f"Paynow adapter requires '{field}' in configuration")

    def get_provider_name(self) -> str:
        return "Paynow"

    def _get_base_url(self) -> str:
        """Get appropriate base URL based on sandbox mode"""
        return self.PAYNOW_SANDBOX_URL if self.config.get('sandbox', False) else self.PAYNOW_INITIATE_URL

    def _generate_hash(self, data: Dict[str, str]) -> str:
        """
        Generate Paynow security hash

        Args:
            data: Data to hash

        Returns:
            SHA512 hash string
        """
        # Paynow expects fields in specific order
        hash_string = ""
        for key in sorted(data.keys()):
            if key != 'hash':
                hash_string += str(data[key])

        hash_string += self.config['integration_key']
        return hashlib.sha512(hash_string.encode('utf-8')).hexdigest().upper()

    def _parse_paynow_response(self, response_text: str) -> Dict[str, str]:
        """
        Parse Paynow response string

        Args:
            response_text: Response from Paynow (key=value pairs)

        Returns:
            Dictionary of response data
        """
        result = {}
        for line in response_text.strip().split('\n'):
            if '=' in line:
                key, value = line.split('=', 1)
                result[key.strip()] = value.strip()
        return result

    def _map_paynow_status(self, status: str) -> PaymentStatus:
        """
        Map Paynow status to our standard status

        Args:
            status: Paynow status string

        Returns:
            Standard PaymentStatus
        """
        status_map = {
            'Paid': PaymentStatus.SUCCESSFUL,
            'Awaiting Delivery': PaymentStatus.SUCCESSFUL,
            'Delivered': PaymentStatus.SUCCESSFUL,
            'Created': PaymentStatus.PENDING,
            'Sent': PaymentStatus.PROCESSING,
            'Cancelled': PaymentStatus.CANCELLED,
            'Disputed': PaymentStatus.FAILED,
            'Refunded': PaymentStatus.REFUNDED,
        }
        return status_map.get(status, PaymentStatus.FAILED)

    def initialize_payment(
        self,
        amount: Decimal,
        currency: str,
        reference: str,
        customer_email: str,
        metadata: Optional[Dict[str, Any]] = None
    ) -> PaymentResult:
        """
        Initialize Paynow payment

        Args:
            amount: Payment amount
            currency: Currency (USD recommended for Paynow)
            reference: Unique payment reference
            customer_email: Customer email
            metadata: Additional data (customer_name, phone, etc.)

        Returns:
            PaymentResult with redirect URL for customer
        """
        try:
            # Build Paynow request data
            data = {
                'id': self.config['integration_id'],
                'reference': reference,
                'amount': str(amount),
                'additionalinfo': metadata.get('description', 'PlasRubber Order') if metadata else 'PlasRubber Order',
                'returnurl': self.config['return_url'],
                'resulturl': self.config['result_url'],
                'authemail': customer_email,
                'status': 'Message',
            }

            # Add optional fields if available in metadata
            if metadata:
                if 'customer_name' in metadata:
                    data['authname'] = metadata['customer_name']
                if 'phone' in metadata:
                    data['authphone'] = metadata['phone']

            # Generate security hash
            data['hash'] = self._generate_hash(data)

            # Make request to Paynow
            response = requests.post(
                self._get_base_url(),
                data=data,
                timeout=30
            )

            # Parse response
            result = self._parse_paynow_response(response.text)

            # Check if initialization was successful
            if result.get('status') == 'Ok':
                return PaymentResult(
                    status=PaymentStatus.PENDING,
                    transaction_id=result.get('pollurl'),
                    reference=reference,
                    amount=amount,
                    currency=currency,
                    redirect_url=result.get('browserurl'),
                    message="Payment initialized successfully",
                    provider_response=result,
                    metadata=metadata
                )
            else:
                return PaymentResult(
                    status=PaymentStatus.FAILED,
                    reference=reference,
                    amount=amount,
                    currency=currency,
                    message=result.get('error', 'Failed to initialize payment'),
                    provider_response=result
                )

        except requests.RequestException as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message=f"Network error: {str(e)}"
            )
        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message=f"Error initializing payment: {str(e)}"
            )

    def verify_payment(self, transaction_id: str) -> PaymentResult:
        """
        Verify Paynow payment status

        Args:
            transaction_id: Poll URL from Paynow

        Returns:
            PaymentResult with current status
        """
        try:
            # Poll URL is the transaction ID in Paynow
            response = requests.get(transaction_id, timeout=30)
            result = self._parse_paynow_response(response.text)

            status = self._map_paynow_status(result.get('status', ''))

            return PaymentResult(
                status=status,
                transaction_id=transaction_id,
                reference=result.get('reference'),
                amount=Decimal(result.get('amount', '0')),
                currency='USD',  # Paynow typically uses USD
                message=result.get('status', 'Unknown status'),
                provider_response=result
            )

        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                transaction_id=transaction_id,
                message=f"Error verifying payment: {str(e)}"
            )

    def process_webhook(self, payload: Dict[str, Any]) -> PaymentResult:
        """
        Process Paynow webhook/result URL callback

        Args:
            payload: Webhook data from Paynow

        Returns:
            PaymentResult with transaction details
        """
        try:
            # Verify hash
            received_hash = payload.get('hash', '')
            calculated_hash = self._generate_hash(payload)

            if received_hash != calculated_hash:
                return PaymentResult(
                    status=PaymentStatus.FAILED,
                    message="Invalid hash - possible tampering detected"
                )

            # Map status
            status = self._map_paynow_status(payload.get('status', ''))

            return PaymentResult(
                status=status,
                transaction_id=payload.get('paynowreference'),
                reference=payload.get('reference'),
                amount=Decimal(payload.get('amount', '0')),
                currency='USD',
                message=payload.get('status', 'Unknown status'),
                provider_response=payload
            )

        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                message=f"Error processing webhook: {str(e)}"
            )

    def refund_payment(
        self,
        transaction_id: str,
        amount: Optional[Decimal] = None,
        reason: Optional[str] = None
    ) -> PaymentResult:
        """
        Refund Paynow payment

        Note: Paynow refunds are typically done manually through the dashboard
        This method returns a pending status for manual processing

        Args:
            transaction_id: Original transaction ID
            amount: Refund amount
            reason: Refund reason

        Returns:
            PaymentResult indicating manual refund required
        """
        return PaymentResult(
            status=PaymentStatus.PENDING,
            transaction_id=transaction_id,
            amount=amount,
            message="Paynow refunds must be processed manually through the merchant dashboard",
            metadata={'reason': reason} if reason else None
        )
