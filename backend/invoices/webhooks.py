"""
Paystack Webhook Handler
Automatically updates invoice status when payments are confirmed.
"""
import json
import hmac
import hashlib
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.conf import settings
from invoices.models import Invoice
import os

PAYSTACK_SECRET_KEY = os.getenv('PAYSTACK_SECRET_KEY', 'sk_test_placeholder')


def verify_paystack_signature(payload, signature):
    """
    Verify that the webhook request is actually from Paystack.
    """
    computed_signature = hmac.new(
        PAYSTACK_SECRET_KEY.encode('utf-8'),
        payload,
        hashlib.sha512
    ).hexdigest()
    return hmac.compare_digest(computed_signature, signature)


@csrf_exempt
@require_POST
def paystack_webhook(request):
    """
    Handle Paystack webhook events.
    
    Paystack sends events for:
    - charge.success: Payment was successful
    - charge.failed: Payment failed
    - transfer.success: Transfer completed
    - transfer.failed: Transfer failed
    
    To set up webhooks:
    1. Go to Paystack Dashboard > Settings > API Keys & Webhooks
    2. Add your webhook URL: https://yourdomain.com/api/webhooks/paystack/
    3. Paystack will send POST requests with event data
    """
    # Get the signature from headers
    signature = request.headers.get('X-Paystack-Signature', '')
    
    # Verify the signature (skip in development if using placeholder key)
    if PAYSTACK_SECRET_KEY != 'sk_test_placeholder':
        if not verify_paystack_signature(request.body, signature):
            return HttpResponse('Invalid signature', status=401)
    
    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return HttpResponse('Invalid JSON', status=400)
    
    event = payload.get('event')
    data = payload.get('data', {})
    
    print(f"[Paystack Webhook] Received event: {event}")
    print(f"[Paystack Webhook] Data: {json.dumps(data, indent=2)}")
    
    # Handle successful charge (payment completed)
    if event == 'charge.success':
        return handle_successful_payment(data)
    
    # Handle failed charge
    elif event == 'charge.failed':
        return handle_failed_payment(data)
    
    # Acknowledge receipt for other events
    return JsonResponse({'status': 'received'})


def handle_successful_payment(data):
    """
    Handle a successful payment event.
    Update the invoice status to PAID.
    """
    reference = data.get('reference')
    metadata = data.get('metadata', {})
    invoice_id = metadata.get('invoice_id')
    amount = data.get('amount', 0) / 100  # Convert from pesewas to GHS
    
    print(f"[Paystack] Payment successful: {reference}, Invoice ID: {invoice_id}, Amount: GHS {amount}")
    
    if invoice_id:
        try:
            invoice = Invoice.objects.get(id=invoice_id)
            invoice.status = 'PAID'
            invoice.payment_reference = reference
            invoice.save()
            print(f"[Paystack] Invoice {invoice.invoice_number} marked as PAID")
            return JsonResponse({
                'status': 'success',
                'message': f'Invoice {invoice.invoice_number} updated to PAID'
            })
        except Invoice.DoesNotExist:
            print(f"[Paystack] Invoice with ID {invoice_id} not found")
            return JsonResponse({
                'status': 'error',
                'message': 'Invoice not found'
            }, status=404)
    
    # If no invoice_id in metadata, try to find by reference
    # This is a fallback for direct charges
    print(f"[Paystack] No invoice_id in metadata, payment recorded without invoice update")
    return JsonResponse({'status': 'success', 'message': 'Payment recorded'})


def handle_failed_payment(data):
    """
    Handle a failed payment event.
    Log the failure for debugging.
    """
    reference = data.get('reference')
    gateway_response = data.get('gateway_response', 'Unknown error')
    metadata = data.get('metadata', {})
    invoice_id = metadata.get('invoice_id')
    
    print(f"[Paystack] Payment failed: {reference}")
    print(f"[Paystack] Reason: {gateway_response}")
    
    if invoice_id:
        try:
            invoice = Invoice.objects.get(id=invoice_id)
            # Optionally log the failed attempt
            print(f"[Paystack] Failed payment for Invoice {invoice.invoice_number}")
        except Invoice.DoesNotExist:
            pass
    
    return JsonResponse({
        'status': 'received',
        'message': 'Failed payment logged'
    })
