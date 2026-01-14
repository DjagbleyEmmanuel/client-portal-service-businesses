from rest_framework import viewsets, permissions
from .models import Invoice
from .serializers import InvoiceSerializer

from django.http import FileResponse
from rest_framework.decorators import action
from .utils import generate_invoice_pdf
from .paystack import initialize_transaction, charge_mobile_money

import stripe
from django.conf import settings
from rest_framework.response import Response

stripe.api_key = settings.STRIPE_SECRET_KEY

class InvoiceViewSet(viewsets.ModelViewSet):
    serializer_class = InvoiceSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['get'])
    def download_pdf(self, request, pk=None):
        invoice = self.get_object()
        pdf_buffer = generate_invoice_pdf(invoice)
        return FileResponse(pdf_buffer, as_attachment=True, filename=f'invoice_{invoice.invoice_number}.pdf')

    @action(detail=True, methods=['post'])
    def create_checkout_session(self, request, pk=None):
        invoice = self.get_object()
        try:
            checkout_session = stripe.checkout.Session.create(
                payment_method_types=['card'],
                line_items=[{
                    'price_data': {
                        'currency': invoice.currency.lower(),
                        'product_data': {
                            'name': f"Invoice {invoice.invoice_number}",
                        },
                        'unit_amount': int(invoice.amount * 100),
                    },
                    'quantity': 1,
                }],
                mode='payment',
                success_url=settings.ALLOWED_HOSTS[0] + '/dashboard?payment=success',
                cancel_url=settings.ALLOWED_HOSTS[0] + '/dashboard?payment=cancel',
                metadata={'invoice_id': invoice.id}
            )
            return Response({'url': checkout_session.url})
        except Exception as e:
            return Response({'error': str(e)}, status=400)

    @action(detail=True, methods=['post'])
    def create_momo_checkout(self, request, pk=None):
        """
        Initiate a Mobile Money payment via Paystack.
        Request body should include: { phone_number: string, provider: 'mtn' | 'vod' | 'tgo' }
        """
        invoice = self.get_object()
        phone_number = request.data.get('phone_number')
        provider = request.data.get('provider', 'mtn')
        
        if not phone_number:
            return Response({'error': 'Phone number is required'}, status=400)
        
        try:
            result = charge_mobile_money(
                email=request.user.email,
                amount_ghs=float(invoice.amount),
                phone_number=phone_number,
                provider=provider,
                invoice_id=invoice.id
            )
            
            if result.get('status'):
                return Response({
                    'message': 'Payment initiated',
                    'reference': result.get('data', {}).get('reference'),
                    'display_text': result.get('data', {}).get('display_text')
                })
            else:
                return Response({'error': result.get('message', 'Payment failed')}, status=400)
        except Exception as e:
            return Response({'error': str(e)}, status=400)

    def get_queryset(self):
        if self.request.user.role == 'ADMIN':
            return Invoice.objects.filter(portal__owner=self.request.user)
        return Invoice.objects.filter(client__user=self.request.user)
