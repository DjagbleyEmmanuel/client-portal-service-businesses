"""
Paystack Integration Module for Mobile Money Payments.
Handles MTN MoMo and other local payment methods in Ghana.
"""
import os
import requests
from django.conf import settings

PAYSTACK_SECRET_KEY = os.getenv('PAYSTACK_SECRET_KEY', 'sk_test_placeholder')
PAYSTACK_BASE_URL = 'https://api.paystack.co'


def initialize_transaction(email, amount_ghs, callback_url, metadata=None):
    """
    Initialize a Paystack transaction.
    Amount should be in GHS, will be converted to Pesewas (x100).
    """
    url = f"{PAYSTACK_BASE_URL}/transaction/initialize"
    headers = {
        'Authorization': f'Bearer {PAYSTACK_SECRET_KEY}',
        'Content-Type': 'application/json'
    }
    data = {
        'email': email,
        'amount': int(amount_ghs * 100),  # Convert to Pesewas
        'currency': 'GHS',
        'callback_url': callback_url,
        'metadata': metadata or {}
    }
    
    response = requests.post(url, json=data, headers=headers)
    return response.json()


def verify_transaction(reference):
    """
    Verify a Paystack transaction by its reference.
    """
    url = f"{PAYSTACK_BASE_URL}/transaction/verify/{reference}"
    headers = {
        'Authorization': f'Bearer {PAYSTACK_SECRET_KEY}',
    }
    
    response = requests.get(url, headers=headers)
    return response.json()


def charge_mobile_money(email, amount_ghs, phone_number, provider='mtn', invoice_id=None):
    """
    Charge a Mobile Money account directly.
    Provider can be 'mtn', 'vod', 'tgo' for MTN, Vodafone, or TiGO.
    """
    url = f"{PAYSTACK_BASE_URL}/charge"
    headers = {
        'Authorization': f'Bearer {PAYSTACK_SECRET_KEY}',
        'Content-Type': 'application/json'
    }
    data = {
        'email': email,
        'amount': int(amount_ghs * 100),
        'currency': 'GHS',
        'mobile_money': {
            'phone': phone_number,
            'provider': provider
        },
        'metadata': {
            'invoice_id': invoice_id,
            'custom_fields': [
                {
                    'display_name': 'Invoice ID',
                    'variable_name': 'invoice_id',
                    'value': str(invoice_id) if invoice_id else ''
                }
            ]
        }
    }
    
    response = requests.post(url, json=data, headers=headers)
    return response.json()

