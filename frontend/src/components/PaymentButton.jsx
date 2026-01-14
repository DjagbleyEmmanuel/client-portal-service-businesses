import React, { useState } from 'react';
import api from '../services/api';
import { CreditCard } from 'lucide-react';

const PaymentButton = ({ invoiceId }) => {
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        try {
            const response = await api.post(`invoices/${invoiceId}/create_checkout_session/`);
            if (response.data.url) {
                window.location.href = response.data.url;
            }
        } catch (err) {
            console.error('Payment failed', err);
            alert('Could not initiate payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handlePayment}
            disabled={loading}
            className={`flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            <CreditCard size={14} />
            {loading ? 'Processing...' : 'Pay Invoice'}
        </button>
    );
};

export default PaymentButton;
