import React, { useState } from 'react';
import api from '../services/api';
import { Phone, Smartphone, CreditCard, ChevronRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const MoMoPaymentModal = ({ isOpen, onClose, invoiceId, amount }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [provider, setProvider] = useState('mtn');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [displayText, setDisplayText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await api.post(`invoices/${invoiceId}/create_momo_checkout/`, {
                phone_number: phoneNumber,
                provider
            });
            setDisplayText(response.data.display_text || 'Check your phone to approve the payment.');
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Payment initiation failed.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                {!success ? (
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center">
                                <Smartphone size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Pay with Mobile Money</h2>
                                <p className="text-gray-500 text-sm">Amount: GHS {amount}</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <Phone size={18} />
                                    </span>
                                    <input
                                        type="tel"
                                        required
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                                        placeholder="024 123 4567"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Network</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'mtn', name: 'MTN', color: 'bg-yellow-400' },
                                        { id: 'vod', name: 'Vodafone', color: 'bg-red-500' },
                                        { id: 'tgo', name: 'AirtelTigo', color: 'bg-blue-500' }
                                    ].map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => setProvider(p.id)}
                                            className={`py-3 rounded-xl font-bold text-sm border-2 transition-all ${provider === p.id
                                                    ? `${p.color} text-white border-transparent`
                                                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                                                }`}
                                        >
                                            {p.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm">
                                    <AlertCircle size={16} />
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-yellow-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-600 transition-all shadow-lg shadow-yellow-200"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        Pay GHS {amount}
                                        <ChevronRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <button onClick={onClose} className="w-full mt-4 py-3 text-gray-500 font-medium hover:text-gray-700">
                            Cancel
                        </button>
                    </div>
                ) : (
                    <div className="p-8 text-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Initiated!</h2>
                        <p className="text-gray-500 mb-6">{displayText}</p>
                        <button
                            onClick={onClose}
                            className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all"
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MoMoPaymentModal;
