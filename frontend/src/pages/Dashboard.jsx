import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Users, FileText, CreditCard, TrendingUp, Plus, ArrowUpRight, ArrowDownRight, MoreHorizontal, Sparkles, Eye, Edit, Send, Trash2 } from 'lucide-react';
import ActivityFeed from '../components/ActivityFeed';
import CreateUpdateModal from '../components/CreateUpdateModal';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../components/DropdownMenu';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon, trend, trendUp, color, gradient }) => (
    <div className={`relative overflow-hidden rounded-2xl p-6 ${gradient} text-white group hover-scale cursor-pointer`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white rounded-full"></div>
        </div>

        <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-sm`}>
                    {icon}
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-green-200' : 'text-red-200'}`}>
                        {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {trend}
                    </div>
                )}
            </div>
            <p className="text-3xl font-bold mb-1">{value}</p>
            <p className="text-sm text-white/80">{title}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [feedKey, setFeedKey] = useState(0);
    const navigate = useNavigate();

    const stats = [
        {
            title: 'Active Clients',
            value: '12',
            icon: <Users size={24} />,
            trend: '+12%',
            trendUp: true,
            gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600'
        },
        {
            title: 'Storage Used',
            value: '4.2 GB',
            icon: <FileText size={24} />,
            trend: '+8%',
            trendUp: true,
            gradient: 'bg-gradient-to-br from-purple-500 to-pink-600'
        },
        {
            title: 'Pending Invoices',
            value: '8',
            icon: <CreditCard size={24} />,
            trend: '-3%',
            trendUp: false,
            gradient: 'bg-gradient-to-br from-orange-500 to-red-500'
        },
        {
            title: 'Monthly Revenue',
            value: 'GHS 5,200',
            icon: <TrendingUp size={24} />,
            trend: '+24%',
            trendUp: true,
            gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600'
        },
    ];

    const handleViewInvoice = (inv) => navigate('/invoices');
    const handlePayInvoice = (inv) => navigate('/invoices');
    const handleViewClient = (client) => navigate('/clients');
    const handleMessageClient = (client) => alert(`Opening chat with ${client.name}`);

    return (
        <Layout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            Business Overview
                            <Sparkles className="text-yellow-500" size={24} />
                        </h1>
                        <p className="text-gray-500 mt-1">Track your clients, tasks, and revenue in real-time.</p>
                    </div>
                    <button
                        onClick={() => setIsUpdateModalOpen(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Post Update
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={stat.title} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                            <StatCard {...stat} />
                        </div>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Activity Feed - Takes up 2 columns */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-800">Project Updates</h3>
                            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
                        </div>
                        <ActivityFeed key={feedKey} />
                    </div>

                    {/* Sidebar Widgets */}
                    <div className="space-y-6">
                        {/* Upcoming Invoices */}
                        <div className="card-glass p-6 animate-slide-up stagger-2">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-gray-800">Upcoming Invoices</h3>
                                <DropdownMenu
                                    trigger={
                                        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreHorizontal size={18} className="text-gray-400" />
                                        </button>
                                    }
                                >
                                    <DropdownItem icon={<Eye size={16} />} onClick={() => navigate('/invoices')}>
                                        View All Invoices
                                    </DropdownItem>
                                    <DropdownItem icon={<Plus size={16} />}>
                                        Create New Invoice
                                    </DropdownItem>
                                </DropdownMenu>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { id: 1, number: 'INV-001', due: 'Jan 16, 2026', amount: 'GHS 1,200' },
                                    { id: 2, number: 'INV-002', due: 'Jan 17, 2026', amount: 'GHS 2,300' },
                                    { id: 3, number: 'INV-003', due: 'Jan 18, 2026', amount: 'GHS 800' },
                                ].map(inv => (
                                    <div key={inv.id} className="flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-orange-500/20">
                                                INV
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{inv.number}</p>
                                                <p className="text-xs text-gray-500">Due: {inv.due}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-gray-800">{inv.amount}</p>
                                            <DropdownMenu
                                                trigger={
                                                    <button className="p-1 hover:bg-gray-100 rounded opacity-0 group-hover:opacity-100 transition-all">
                                                        <MoreHorizontal size={14} className="text-gray-400" />
                                                    </button>
                                                }
                                            >
                                                <DropdownItem icon={<Eye size={16} />} onClick={() => handleViewInvoice(inv)}>
                                                    View
                                                </DropdownItem>
                                                <DropdownItem icon={<CreditCard size={16} />} onClick={() => handlePayInvoice(inv)}>
                                                    Mark Paid
                                                </DropdownItem>
                                                <DropdownItem icon={<Send size={16} />}>
                                                    Send Reminder
                                                </DropdownItem>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Clients */}
                        <div className="card-glass p-6 animate-slide-up stagger-3">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-gray-800">Recent Clients</h3>
                                <DropdownMenu
                                    trigger={
                                        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreHorizontal size={18} className="text-gray-400" />
                                        </button>
                                    }
                                >
                                    <DropdownItem icon={<Eye size={16} />} onClick={() => navigate('/clients')}>
                                        View All Clients
                                    </DropdownItem>
                                    <DropdownItem icon={<Plus size={16} />}>
                                        Add New Client
                                    </DropdownItem>
                                </DropdownMenu>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { name: 'Ama Mensah', avatar: 'AM', color: 'from-blue-500 to-indigo-600', projects: 3 },
                                    { name: 'Kofi Owusu', avatar: 'KO', color: 'from-green-500 to-emerald-600', projects: 1 },
                                    { name: 'Esi Boateng', avatar: 'EB', color: 'from-purple-500 to-pink-600', projects: 5 },
                                ].map((client, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 bg-gradient-to-br ${client.color} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                                                {client.avatar}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{client.name}</p>
                                                <p className="text-xs text-gray-500">Active • {client.projects} projects</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            <DropdownMenu
                                                trigger={
                                                    <button className="p-1 hover:bg-gray-100 rounded opacity-0 group-hover:opacity-100 transition-all">
                                                        <MoreHorizontal size={14} className="text-gray-400" />
                                                    </button>
                                                }
                                            >
                                                <DropdownItem icon={<Eye size={16} />} onClick={() => handleViewClient(client)}>
                                                    View Profile
                                                </DropdownItem>
                                                <DropdownItem icon={<Send size={16} />} onClick={() => handleMessageClient(client)}>
                                                    Send Message
                                                </DropdownItem>
                                                <DropdownItem icon={<FileText size={16} />}>
                                                    View Files
                                                </DropdownItem>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <CreateUpdateModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                portalId={1}
                onSuccess={() => setFeedKey(prev => prev + 1)}
            />
        </Layout>
    );
};

export default Dashboard;
