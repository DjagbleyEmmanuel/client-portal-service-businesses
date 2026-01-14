import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Plus, Search, Mail, MoreVertical, Filter, Download, UserPlus, Edit, Trash2, Send, Eye, Phone, Building } from 'lucide-react';
import InviteClientModal from '../components/InviteClientModal';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../components/DropdownMenu';

const Clients = () => {
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');

    const clients = [
        { id: 1, name: 'Ama K. Mensah', business: 'Mensah Consulting', email: 'ama@mensah.com', phone: '+233 24 123 4567', status: 'Active', avatar: 'AM', color: 'from-blue-500 to-indigo-600', projects: 3 },
        { id: 2, name: 'Kofi Owusu', business: 'Owusu Designs', email: 'kofi@owusu.com', phone: '+233 20 987 6543', status: 'Pending', avatar: 'KO', color: 'from-orange-500 to-red-500', projects: 1 },
        { id: 3, name: 'Esi Boateng', business: 'Boateng Legal', email: 'esi@boateng.com', phone: '+233 55 555 1234', status: 'Active', avatar: 'EB', color: 'from-purple-500 to-pink-600', projects: 5 },
        { id: 4, name: 'Kwame Asante', business: 'Asante Tech', email: 'kwame@asante.com', phone: '+233 27 333 9876', status: 'Active', avatar: 'KA', color: 'from-emerald-500 to-teal-600', projects: 2 },
    ];

    const filteredClients = clients.filter(client => {
        const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.business.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = selectedStatus === 'all' || client.status.toLowerCase() === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    const handleViewClient = (client) => {
        alert(`Viewing ${client.name}'s profile`);
    };

    const handleEditClient = (client) => {
        alert(`Editing ${client.name}`);
    };

    const handleSendMessage = (client) => {
        alert(`Sending message to ${client.email}`);
    };

    const handleDeleteClient = (client) => {
        if (confirm(`Are you sure you want to remove ${client.name}?`)) {
            alert(`${client.name} removed`);
        }
    };

    return (
        <Layout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
                        <p className="text-gray-500 mt-1">Manage and invite your clients to their portal.</p>
                    </div>
                    <button
                        onClick={() => setIsInviteModalOpen(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <UserPlus size={20} />
                        Invite Client
                    </button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { label: 'Total Clients', value: clients.length, color: 'text-blue-600', bg: 'bg-blue-50' },
                        { label: 'Active', value: clients.filter(c => c.status === 'Active').length, color: 'text-green-600', bg: 'bg-green-50' },
                        { label: 'Pending', value: clients.filter(c => c.status === 'Pending').length, color: 'text-orange-600', bg: 'bg-orange-50' },
                    ].map((stat, i) => (
                        <div key={i} className="card-glass p-4 flex items-center gap-4">
                            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                                <span className={`text-xl font-bold ${stat.color}`}>{stat.value}</span>
                            </div>
                            <span className="font-medium text-gray-600">{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Filters & Search */}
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
                            placeholder="Search clients..."
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-pointer"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                        </select>
                        <button className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <Filter size={20} className="text-gray-500" />
                        </button>
                        <button className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <Download size={20} className="text-gray-500" />
                        </button>
                    </div>
                </div>

                {/* Client Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredClients.map((client, index) => (
                        <div
                            key={client.id}
                            className="card-glass p-5 hover-scale cursor-pointer animate-slide-up"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${client.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                                        {client.avatar}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">{client.name}</h3>
                                        <p className="text-gray-500">{client.business}</p>
                                    </div>
                                </div>

                                <DropdownMenu
                                    trigger={
                                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreVertical size={20} className="text-gray-400" />
                                        </button>
                                    }
                                >
                                    <DropdownItem icon={<Eye size={16} />} onClick={() => handleViewClient(client)}>
                                        View Profile
                                    </DropdownItem>
                                    <DropdownItem icon={<Edit size={16} />} onClick={() => handleEditClient(client)}>
                                        Edit Client
                                    </DropdownItem>
                                    <DropdownItem icon={<Send size={16} />} onClick={() => handleSendMessage(client)}>
                                        Send Message
                                    </DropdownItem>
                                    <DropdownDivider />
                                    <DropdownItem icon={<Trash2 size={16} />} onClick={() => handleDeleteClient(client)} danger>
                                        Remove Client
                                    </DropdownItem>
                                </DropdownMenu>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Mail size={14} />
                                    {client.email}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Phone size={14} />
                                    {client.phone}
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <span className="text-sm text-gray-500">{client.projects} projects</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${client.status === 'Active'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-orange-100 text-orange-700'
                                    }`}>
                                    {client.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <InviteClientModal
                isOpen={isInviteModalOpen}
                onClose={() => setIsInviteModalOpen(false)}
                portalId={1}
            />
        </Layout>
    );
};

export default Clients;
