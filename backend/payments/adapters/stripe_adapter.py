"""
Stripe Payment Adapter
Adapts Stripe payment gateway to our standard interface
"""
from typing import Dict, Any, Optional
from decimal import Decimal

from .base import PaymentAdapter, PaymentResult, PaymentStatus


class StripeAdapter(PaymentAdapter):
    """
    Stripe Payment Gateway Adapter

    Configuration required:
    - api_key: Stripe secret API key
    - public_key: Stripe publishable key (for frontend)
    - webhook_secret: Stripe webhook signing secret
    - success_url: URL to redirect after successful payment
    - cancel_url: URL to redirect after cancelled payment

    Note: Install stripe package: pip install stripe
    """

    def validate_config(self) -> None:
        """Validate Stripe configuration"""
        required_fields = ['api_key']

        for field in required_fields:
            if field not in self.config:
                raise ValueError(f"Stripe adapter requires '{field}' in configuration")

        # Try to import and configure stripe
        try:
            import stripe
            self.stripe = stripe
            self.stripe.api_key = self.config['api_key']
        except ImportError:
            raise ValueError("Stripe package not installed. Run: pip install stripe")

    def get_provider_name(self) -> str:
        return "Stripe"

    def _convert_to_cents(self, amount: Decimal) -> int:
        """
        Convert decimal amount to cents (Stripe uses smallest currency unit)

        Args:
            amount: Amount in dollars

        Returns:
            Amount in cents
        """
        return int(amount * 100)

    def _convert_from_cents(self, cents: int) -> Decimal:
        """
        Convert cents to decimal amount

        Args:
            cents: Amount in cents

        Returns:
            Amount in dollars
        """
        return Decimal(cents) / 100

    def _map_stripe_status(self, status: str) -> PaymentStatus:
        """
        Map Stripe payment status to our standard status

        Args:
            status: Stripe status string

        Returns:
            Standard PaymentStatus
        """
        status_map = {
            'succeeded': PaymentStatus.SUCCESSFUL,
            'pending': PaymentStatus.PENDING,
            'processing': PaymentStatus.PROCESSING,
            'requires_payment_method': PaymentStatus.PENDING,
            'requires_confirmation': PaymentStatus.PENDING,
            'requires_action': PaymentStatus.PENDING,
            'canceled': PaymentStatus.CANCELLED,
            'failed': PaymentStatus.FAILED,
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
        Initialize Stripe payment using Checkout Session

        Args:
            amount: Payment amount
            currency: Currency code (usd, eur, etc.)
            reference: Unique payment reference
            customer_email: Customer email
            metadata: Additional data (order_id, description, etc.)

        Returns:
            PaymentResult with checkout session URL
        """
        try:
            # Prepare line items
            line_items = [{
                'price_data': {
                    'currency': currency.lower(),
                    'product_data': {
                        'name': metadata.get('description', 'PlasRubber Order') if metadata else 'PlasRubber Order',
                    },
                    'unit_amount': self._convert_to_cents(amount),
                },
                'quantity': 1,
            }]

            # Create checkout session
            session = self.stripe.checkout.Session.create(
                payment_method_types=['card'],
                line_items=line_items,
                mode='payment',
                success_url=self.config.get('success_url', 'https://example.com/success?session_id={CHECKOUT_SESSION_ID}'),
                cancel_url=self.config.get('cancel_url', 'https://example.com/cancel'),
                customer_email=customer_email,
                client_reference_id=reference,
                metadata=metadata or {},
            )

            return PaymentResult(
                status=PaymentStatus.PENDING,
                transaction_id=session.id,
                reference=reference,
                amount=amount,
                currency=currency,
                redirect_url=session.url,
                message="Checkout session created successfully",
                provider_response={'session_id': session.id},
                metadata=metadata
            )

        except self.stripe.error.CardError as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message=f"Card error: {e.user_message}"
            )
        except self.stripe.error.StripeError as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message=f"Stripe error: {str(e)}"
            )
        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                reference=reference,
                message=f"Error initializing payment: {str(e)}"
            )

    def verify_payment(self, transaction_id: str) -> PaymentResult:
        """
        Verify Stripe payment status

        Args:
            transaction_id: Stripe checkout session ID or payment intent ID

        Returns:
            PaymentResult with current status
        """
        try:
            # Try to retrieve as checkout session first
            if transaction_id.startswith('cs_'):
                session = self.stripe.checkout.Session.retrieve(transaction_id)

                # Get payment intent for detailed status
                if session.payment_intent:
                    payment_intent = self.stripe.PaymentIntent.retrieve(session.payment_intent)
                    status = self._map_stripe_status(payment_intent.status)
                else:
                    status = PaymentStatus.PENDING

                return PaymentResult(
                    status=status,
                    transaction_id=transaction_id,
                    reference=session.client_reference_id,
                    amount=self._convert_from_cents(session.amount_total) if session.amount_total else None,
                    currency=session.currency.upper() if session.currency else 'USD',
                    message=f"Payment {payment_intent.status if session.payment_intent else 'pending'}",
                    provider_response={
                        'session_id': session.id,
                        'payment_intent': session.payment_intent
                    }
                )

            # Try as payment intent
            elif transaction_id.startswith('pi_'):
                payment_intent = self.stripe.PaymentIntent.retrieve(transaction_id)
                status = self._map_stripe_status(payment_intent.status)

                return PaymentResult(
                    status=status,
                    transaction_id=transaction_id,
                    amount=self._convert_from_cents(payment_intent.amount),
                    currency=payment_intent.currency.upper(),
                    message=f"Payment {payment_intent.status}",
                    provider_response={'payment_intent_id': payment_intent.id}
                )

            else:
                return PaymentResult(
                    status=PaymentStatus.FAILED,
                    transaction_id=transaction_id,
                    message="Invalid transaction ID format"
                )

        except self.stripe.error.StripeError as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                transaction_id=transaction_id,
                message=f"Error verifying payment: {str(e)}"
            )
        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                transaction_id=transaction_id,
                message=f"Error verifying payment: {str(e)}"
            )

    def process_webhook(self, payload: Dict[str, Any]) -> PaymentResult:
        """
        Process Stripe webhook event

        Args:
            payload: Webhook event data from Stripe
                    Should include 'raw_body' and 'signature' for verification

        Returns:
            PaymentResult with transaction details
        """
        try:
            # Verify webhook signature
            if 'raw_body' in payload and 'signature' in payload:
                webhook_secret = self.config.get('webhook_secret')
                if webhook_secret:
                    event = self.stripe.Webhook.construct_event(
                        payload['raw_body'],
                        payload['signature'],
                        webhook_secret
                    )
                else:
                    # If no webhook secret, parse the event data directly
                    event = payload.get('event_data', {})
            else:
                event = payload

            event_type = event.get('type', '')
            event_data = event.get('data', {}).get('object', {})

            # Handle different event types
            if event_type == 'checkout.session.completed':
                session = event_data
                return PaymentResult(
                    status=PaymentStatus.SUCCESSFUL,
                    transaction_id=session.get('id'),
                    reference=session.get('client_reference_id'),
                    amount=self._convert_from_cents(session.get('amount_total', 0)),
                    currency=session.get('currency', 'usd').upper(),
                    message="Payment successful",
                    provider_response=event_data
                )

            elif event_type == 'payment_intent.succeeded':
                payment_intent = event_data
                return PaymentResult(
                    status=PaymentStatus.SUCCESSFUL,
                    transaction_id=payment_intent.get('id'),
                    amount=self._convert_from_cents(payment_intent.get('amount', 0)),
                    currency=payment_intent.get('currency', 'usd').upper(),
                    message="Payment successful",
                    provider_response=event_data
                )

            elif event_type == 'payment_intent.payment_failed':
                payment_intent = event_data
                return PaymentResult(
                    status=PaymentStatus.FAILED,
                    transaction_id=payment_intent.get('id'),
                    amount=self._convert_from_cents(payment_intent.get('amount', 0)),
                    currency=payment_intent.get('currency', 'usd').upper(),
                    message="Payment failed",
                    provider_response=event_data
                )

            elif event_type == 'charge.refunded':
                charge = event_data
                return PaymentResult(
                    status=PaymentStatus.REFUNDED,
                    transaction_id=charge.get('id'),
                    amount=self._convert_from_cents(charge.get('amount_refunded', 0)),
                    currency=charge.get('currency', 'usd').upper(),
                    message="Payment refunded",
                    provider_response=event_data
                )

            else:
                return PaymentResult(
                    status=PaymentStatus.PENDING,
                    message=f"Unhandled event type: {event_type}",
                    provider_response=event_data
                )

        except self.stripe.error.SignatureVerificationError:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                message="Invalid webhook signature"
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
        Refund Stripe payment

        Args:
            transaction_id: Payment intent ID or charge ID
            amount: Refund amount (None for full refund)
            reason: Refund reason

        Returns:
            PaymentResult with refund details
        """
        try:
            # Build refund parameters
            refund_params = {}

            # Get payment intent to find the charge
            if transaction_id.startswith('pi_'):
                payment_intent = self.stripe.PaymentIntent.retrieve(transaction_id)
                if payment_intent.charges and payment_intent.charges.data:
                    refund_params['charge'] = payment_intent.charges.data[0].id
            elif transaction_id.startswith('ch_'):
                refund_params['charge'] = transaction_id
            else:
                return PaymentResult(
                    status=PaymentStatus.FAILED,
                    transaction_id=transaction_id,
                    message="Invalid transaction ID for refund"
                )

            # Add amount if partial refund
            if amount:
                refund_params['amount'] = self._convert_to_cents(amount)

            # Add reason
            if reason:
                refund_params['reason'] = reason

            # Create refund
            refund = self.stripe.Refund.create(**refund_params)

            return PaymentResult(
                status=PaymentStatus.REFUNDED if refund.status == 'succeeded' else PaymentStatus.PENDING,
                transaction_id=refund.id,
                amount=self._convert_from_cents(refund.amount) if refund.amount else None,
                currency=refund.currency.upper() if refund.currency else 'USD',
                message=f"Refund {refund.status}",
                provider_response={'refund_id': refund.id, 'status': refund.status}
            )

        except self.stripe.error.StripeError as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                transaction_id=transaction_id,
                message=f"Refund failed: {str(e)}"
            )
        except Exception as e:
            return PaymentResult(
                status=PaymentStatus.FAILED,
                transaction_id=transaction_id,
                message=f"Error processing refund: {str(e)}"
            )
