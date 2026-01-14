import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Loader2, FileText, UserPlus, AlertCircle } from 'lucide-react';
import api from '../services/api';

const CreateInvoiceModal = ({ isOpen, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [clients, setClients] = useState([]);
    const [loadingClients, setLoadingClients] = useState(true);
    const [error, setError] = useState('');

    const [clientId, setClientId] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [currency, setCurrency] = useState('GHS');
    const [items, setItems] = useState([
        { description: '', quantity: 1, unit_price: '' }
    ]);

    useEffect(() => {
        if (isOpen) {
            fetchClients();
            // Set default due date to 14 days from now
            const defaultDate = new Date();
            defaultDate.setDate(defaultDate.getDate() + 14);
            setDueDate(defaultDate.toISOString().split('T')[0]);
        }
    }, [isOpen]);

    const fetchClients = async () => {
        setLoadingClients(true);
        try {
            const response = await api.get('clients/');
            setClients(response.data || []);
        } catch (error) {
            console.error('Failed to fetch clients', error);
            setClients([]);
        } finally {
            setLoadingClients(false);
        }
    };

    const addItem = () => {
        setItems([...items, { description: '', quantity: 1, unit_price: '' }]);
    };

    const removeItem = (index) => {
        if (items.length > 1) {
            setItems(items.filter((_, i) => i !== index));
        }
    };

    const updateItem = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const calculateTotal = () => {
        return items.reduce((sum, item) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unit_price) || 0;
            return sum + (qty * price);
        }, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!clientId) {
            setError('Please select a client');
            return;
        }

        if (!dueDate) {
            setError('Please set a due date');
            return;
        }

        const validItems = items.filter(item => item.description && item.unit_price);
        if (validItems.length === 0) {
            setError('Please add at least one item');
            return;
        }

        setLoading(true);
        try {
            // Generate invoice number
            const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;

            const response = await api.post('invoices/', {
                client: clientId,
                invoice_number: invoiceNumber,
                amount: calculateTotal(),
                currency,
                due_date: dueDate,
                status: 'PENDING'
            });

            // Reset form
            setClientId('');
            setItems([{ description: '', quantity: 1, unit_price: '' }]);

            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('Failed to create invoice', error);
            setError(error.response?.data?.detail || 'Failed to create invoice');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white">
                            <FileText size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Create Invoice</h2>
                            <p className="text-sm text-gray-500">Add a new invoice for a client</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={20} className="text-gray-400" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                    <div className="space-y-6">
                        {/* Client & Due Date */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Client</label>
                                {loadingClients ? (
                                    <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center gap-2 text-gray-500">
                                        <Loader2 className="animate-spin" size={16} />
                                        Loading clients...
                                    </div>
                                ) : clients.length === 0 ? (
                                    <div className="w-full p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="text-yellow-600 flex-shrink-0" size={20} />
                                            <div>
                                                <p className="text-sm font-medium text-yellow-800">No clients yet</p>
                                                <p className="text-xs text-yellow-700 mt-1">
                                                    You need to invite clients first before creating invoices.
                                                </p>
                                                <a
                                                    href="/clients"
                                                    className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-yellow-700 hover:text-yellow-800"
                                                >
                                                    <UserPlus size={14} />
                                                    Go to Clients page
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <select
                                        value={clientId}
                                        onChange={(e) => setClientId(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                        required
                                    >
                                        <option value="">Select a client</option>
                                        {clients.map(client => (
                                            <option key={client.id} value={client.id}>
                                                {client.business_name || client.user?.email || `Client #${client.id}`}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date</label>
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Currency */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Currency</label>
                            <div className="flex gap-3">
                                {['GHS', 'USD'].map(curr => (
                                    <button
                                        key={curr}
                                        type="button"
                                        onClick={() => setCurrency(curr)}
                                        className={`px-6 py-2 rounded-xl font-medium transition-all ${currency === curr
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                            }`}
                                    >
                                        {curr}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Line Items */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-sm font-semibold text-gray-700">Invoice Items</label>
                                <button
                                    type="button"
                                    onClick={addItem}
                                    className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    <Plus size={16} />
                                    Add Item
                                </button>
                            </div>

                            <div className="space-y-3">
                                {items.map((item, index) => (
                                    <div key={index} className="flex gap-3 items-start">
                                        <input
                                            type="text"
                                            value={item.description}
                                            onChange={(e) => updateItem(index, 'description', e.target.value)}
                                            placeholder="Description"
                                            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                        />
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                                            placeholder="Qty"
                                            min="1"
                                            className="w-20 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-center"
                                        />
                                        <input
                                            type="number"
                                            value={item.unit_price}
                                            onChange={(e) => updateItem(index, 'unit_price', e.target.value)}
                                            placeholder="Price"
                                            step="0.01"
                                            className="w-28 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeItem(index)}
                                            className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-colors"
                                            disabled={items.length === 1}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Total */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <span className="font-semibold text-gray-700">Total Amount</span>
                            <span className="text-2xl font-bold text-gray-900">
                                {currency} {calculateTotal().toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                                {error}
                            </div>
                        )}
                    </div>
                </form>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t bg-gray-50">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-3 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || clients.length === 0}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Plus size={20} />
                                Create Invoice
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateInvoiceModal;
