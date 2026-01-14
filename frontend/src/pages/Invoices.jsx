import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Plus, Search, Filter, Download, MoreVertical, FileText, CreditCard, Clock, CheckCircle, AlertCircle, DollarSign, Eye, Send, Printer, Trash2, RefreshCw } from 'lucide-react';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../components/DropdownMenu';
import MoMoPaymentModal from '../components/MoMoPaymentModal';
import CreateInvoiceModal from '../components/CreateInvoiceModal';

const Invoices = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [momoModalOpen, setMomoModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const invoices = [
        { id: 1, number: 'INV-001', client: 'Ama K. Mensah', amount: 1500, currency: 'GHS', status: 'Paid', dueDate: '2026-01-10', paidDate: '2026-01-08' },
        { id: 2, number: 'INV-002', client: 'Kofi Owusu', amount: 2300, currency: 'GHS', status: 'Pending', dueDate: '2026-01-20', paidDate: null },
        { id: 3, number: 'INV-003', client: 'Esi Boateng', amount: 800, currency: 'GHS', status: 'Overdue', dueDate: '2026-01-05', paidDate: null },
        { id: 4, number: 'INV-004', client: 'Kwame Asante', amount: 3200, currency: 'GHS', status: 'Paid', dueDate: '2026-01-15', paidDate: '2026-01-12' },
        { id: 5, number: 'INV-005', client: 'Ama K. Mensah', amount: 950, currency: 'GHS', status: 'Pending', dueDate: '2026-01-25', paidDate: null },
    ];

    const getStatusConfig = (status) => {
        switch (status) {
            case 'Paid':
                return { icon: <CheckCircle size={16} />, bg: 'bg-green-100', text: 'text-green-700', iconColor: 'text-green-500' };
            case 'Pending':
                return { icon: <Clock size={16} />, bg: 'bg-yellow-100', text: 'text-yellow-700', iconColor: 'text-yellow-500' };
            case 'Overdue':
                return { icon: <AlertCircle size={16} />, bg: 'bg-red-100', text: 'text-red-700', iconColor: 'text-red-500' };
            default:
                return { icon: <Clock size={16} />, bg: 'bg-gray-100', text: 'text-gray-700', iconColor: 'text-gray-500' };
        }
    };

    const stats = [
        { label: 'Total Revenue', value: 'GHS 8,750', icon: <DollarSign size={24} />, gradient: 'from-emerald-500 to-teal-600' },
        { label: 'Pending', value: 'GHS 3,250', icon: <Clock size={24} />, gradient: 'from-yellow-500 to-orange-500' },
        { label: 'Overdue', value: 'GHS 800', icon: <AlertCircle size={24} />, gradient: 'from-red-500 to-pink-600' },
    ];

    const filteredInvoices = invoices.filter(inv => {
        const matchesSearch = inv.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inv.client.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = selectedStatus === 'all' || inv.status.toLowerCase() === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    const handleViewInvoice = (invoice) => {
        alert(`Viewing invoice ${invoice.number}`);
    };

    const handleDownloadPdf = (invoice) => {
        alert(`Downloading PDF for ${invoice.number}`);
    };

    const handleSendReminder = (invoice) => {
        alert(`Sending reminder for ${invoice.number} to ${invoice.client}`);
    };

    const handlePayWithMomo = (invoice) => {
        setSelectedInvoice(invoice);
        setMomoModalOpen(true);
    };

    const handleMarkAsPaid = (invoice) => {
        alert(`${invoice.number} marked as paid`);
    };

    const handleDeleteInvoice = (invoice) => {
        if (confirm(`Are you sure you want to delete ${invoice.number}?`)) {
            alert(`${invoice.number} deleted`);
        }
    };

    const handleInvoiceCreated = () => {
        setRefreshKey(prev => prev + 1);
        alert('Invoice created successfully!');
    };

    return (
        <Layout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
                        <p className="text-gray-500 mt-1">Track payments and manage billing.</p>
                    </div>
                    <button
                        onClick={() => setCreateModalOpen(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus size={20} />
                        New Invoice
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br ${stat.gradient} text-white animate-slide-up`}
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full"></div>
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-white/80 mb-1">{stat.label}</p>
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                </div>
                                <div className="p-3 bg-white/20 rounded-xl">
                                    {stat.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filters */}
                <div className="card-glass p-4 flex flex-col md:flex-row items-stretch md:items-center gap-4">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                            <Search size={20} />
                        </span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                            placeholder="Search invoices..."
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-pointer"
                        >
                            <option value="all">All Status</option>
                            <option value="paid">Paid</option>
                            <option value="pending">Pending</option>
                            <option value="overdue">Overdue</option>
                        </select>
                        <button className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <Download size={20} className="text-gray-500" />
                        </button>
                    </div>
                </div>

                {/* Invoice Table */}
                <div className="card-glass overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Invoice</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredInvoices.map((invoice, index) => {
                                    const statusConfig = getStatusConfig(invoice.status);
                                    return (
                                        <tr
                                            key={invoice.id}
                                            className="hover:bg-blue-50/50 transition-colors cursor-pointer animate-slide-up"
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                                                        <FileText size={18} />
                                                    </div>
                                                    <span className="font-bold text-gray-900">{invoice.number}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-700">{invoice.client}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-900">{invoice.currency} {invoice.amount.toLocaleString()}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${statusConfig.bg} ${statusConfig.text}`}>
                                                    <span className={statusConfig.iconColor}>{statusConfig.icon}</span>
                                                    {invoice.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-500">{new Date(invoice.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <DropdownMenu
                                                    trigger={
                                                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                            <MoreVertical size={18} className="text-gray-400" />
                                                        </button>
                                                    }
                                                >
                                                    <DropdownItem icon={<Eye size={16} />} onClick={() => handleViewInvoice(invoice)}>
                                                        View Invoice
                                                    </DropdownItem>
                                                    <DropdownItem icon={<Printer size={16} />} onClick={() => handleDownloadPdf(invoice)}>
                                                        Download PDF
                                                    </DropdownItem>
                                                    {invoice.status !== 'Paid' && (
                                                        <>
                                                            <DropdownItem icon={<Send size={16} />} onClick={() => handleSendReminder(invoice)}>
                                                                Send Reminder
                                                            </DropdownItem>
                                                            <DropdownItem icon={<CreditCard size={16} />} onClick={() => handlePayWithMomo(invoice)}>
                                                                Pay with MoMo
                                                            </DropdownItem>
                                                            <DropdownItem icon={<CheckCircle size={16} />} onClick={() => handleMarkAsPaid(invoice)}>
                                                                Mark as Paid
                                                            </DropdownItem>
                                                        </>
                                                    )}
                                                    <DropdownDivider />
                                                    <DropdownItem icon={<Trash2 size={16} />} onClick={() => handleDeleteInvoice(invoice)} danger>
                                                        Delete Invoice
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {selectedInvoice && (
                <MoMoPaymentModal
                    isOpen={momoModalOpen}
                    onClose={() => { setMomoModalOpen(false); setSelectedInvoice(null); }}
                    invoiceId={selectedInvoice.id}
                    amount={selectedInvoice.amount}
                />
            )}

            <CreateInvoiceModal
                isOpen={createModalOpen}
                onClose={() => setCreateModalOpen(false)}
                onSuccess={handleInvoiceCreated}
            />
        </Layout>
    );
};

export default Invoices;
