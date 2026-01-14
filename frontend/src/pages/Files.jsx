import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Upload, Search, Filter, Grid, List, MoreVertical, FileText, Image, Film, Archive, Download, Trash2, Eye, FolderOpen, HardDrive, Share2, Link, Edit, Copy } from 'lucide-react';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../components/DropdownMenu';

const Files = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');

    const files = [
        { id: 1, name: 'Project Proposal.pdf', type: 'document', size: '2.4 MB', date: '2026-01-10', client: 'Ama Mensah' },
        { id: 2, name: 'Brand Guidelines.pdf', type: 'document', size: '5.1 MB', date: '2026-01-08', client: 'Kofi Owusu' },
        { id: 3, name: 'Website Mockup.png', type: 'image', size: '1.8 MB', date: '2026-01-12', client: 'Esi Boateng' },
        { id: 4, name: 'Promo Video.mp4', type: 'video', size: '45.2 MB', date: '2026-01-05', client: 'Kwame Asante' },
        { id: 5, name: 'Assets.zip', type: 'archive', size: '120 MB', date: '2026-01-14', client: 'Ama Mensah' },
        { id: 6, name: 'Contract.pdf', type: 'document', size: '0.8 MB', date: '2026-01-09', client: 'Kofi Owusu' },
    ];

    const getFileIcon = (type) => {
        switch (type) {
            case 'document': return { icon: <FileText size={24} />, gradient: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50' };
            case 'image': return { icon: <Image size={24} />, gradient: 'from-purple-500 to-pink-600', bg: 'bg-purple-50' };
            case 'video': return { icon: <Film size={24} />, gradient: 'from-red-500 to-orange-500', bg: 'bg-red-50' };
            case 'archive': return { icon: <Archive size={24} />, gradient: 'from-yellow-500 to-amber-500', bg: 'bg-yellow-50' };
            default: return { icon: <FileText size={24} />, gradient: 'from-gray-500 to-gray-600', bg: 'bg-gray-50' };
        }
    };

    const stats = [
        { label: 'Total Files', value: files.length, icon: <FolderOpen size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Storage Used', value: '175.3 MB', icon: <HardDrive size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    const filteredFiles = files.filter(file =>
        file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.client.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handlePreview = (file) => {
        alert(`Previewing ${file.name}`);
    };

    const handleDownload = (file) => {
        alert(`Downloading ${file.name}`);
    };

    const handleShare = (file) => {
        alert(`Sharing ${file.name}`);
    };

    const handleCopyLink = (file) => {
        navigator.clipboard.writeText(`https://portal.example.com/files/${file.id}`);
        alert(`Link copied for ${file.name}`);
    };

    const handleRename = (file) => {
        const newName = prompt('Enter new file name:', file.name);
        if (newName) {
            alert(`Renamed to ${newName}`);
        }
    };

    const handleDelete = (file) => {
        if (confirm(`Are you sure you want to delete ${file.name}?`)) {
            alert(`${file.name} deleted`);
        }
    };

    return (
        <Layout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Files</h1>
                        <p className="text-gray-500 mt-1">Securely share files with your clients.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-2">
                        <Upload size={20} />
                        Upload Files
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stats.map((stat, i) => (
                        <div key={i} className="card-glass p-5 flex items-center gap-4">
                            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-sm text-gray-500">{stat.label}</p>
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
                            placeholder="Search files..."
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <Filter size={20} className="text-gray-500" />
                        </button>
                        <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                <Grid size={20} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                <List size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Files Grid/List */}
                {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredFiles.map((file, index) => {
                            const fileConfig = getFileIcon(file.type);
                            return (
                                <div
                                    key={file.id}
                                    className="card-glass p-5 hover-scale cursor-pointer group animate-slide-up"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-14 h-14 bg-gradient-to-br ${fileConfig.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                                            {fileConfig.icon}
                                        </div>
                                        <DropdownMenu
                                            trigger={
                                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                                    <MoreVertical size={18} className="text-gray-400" />
                                                </button>
                                            }
                                        >
                                            <DropdownItem icon={<Eye size={16} />} onClick={() => handlePreview(file)}>
                                                Preview
                                            </DropdownItem>
                                            <DropdownItem icon={<Download size={16} />} onClick={() => handleDownload(file)}>
                                                Download
                                            </DropdownItem>
                                            <DropdownItem icon={<Share2 size={16} />} onClick={() => handleShare(file)}>
                                                Share
                                            </DropdownItem>
                                            <DropdownItem icon={<Link size={16} />} onClick={() => handleCopyLink(file)}>
                                                Copy Link
                                            </DropdownItem>
                                            <DropdownItem icon={<Edit size={16} />} onClick={() => handleRename(file)}>
                                                Rename
                                            </DropdownItem>
                                            <DropdownDivider />
                                            <DropdownItem icon={<Trash2 size={16} />} onClick={() => handleDelete(file)} danger>
                                                Delete
                                            </DropdownItem>
                                        </DropdownMenu>
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1 truncate">{file.name}</h3>
                                    <p className="text-sm text-gray-500 mb-3">Shared with {file.client}</p>
                                    <div className="flex items-center justify-between text-xs text-gray-400">
                                        <span>{file.size}</span>
                                        <span>{new Date(file.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="card-glass overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">File</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Size</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredFiles.map((file, index) => {
                                    const fileConfig = getFileIcon(file.type);
                                    return (
                                        <tr key={file.id} className="hover:bg-blue-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 bg-gradient-to-br ${fileConfig.gradient} rounded-xl flex items-center justify-center text-white`}>
                                                        {React.cloneElement(fileConfig.icon, { size: 18 })}
                                                    </div>
                                                    <span className="font-medium text-gray-900">{file.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{file.client}</td>
                                            <td className="px-6 py-4 text-gray-500">{file.size}</td>
                                            <td className="px-6 py-4 text-gray-500">{new Date(file.date).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                <DropdownMenu
                                                    trigger={
                                                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                            <MoreVertical size={18} className="text-gray-400" />
                                                        </button>
                                                    }
                                                >
                                                    <DropdownItem icon={<Eye size={16} />} onClick={() => handlePreview(file)}>
                                                        Preview
                                                    </DropdownItem>
                                                    <DropdownItem icon={<Download size={16} />} onClick={() => handleDownload(file)}>
                                                        Download
                                                    </DropdownItem>
                                                    <DropdownItem icon={<Share2 size={16} />} onClick={() => handleShare(file)}>
                                                        Share
                                                    </DropdownItem>
                                                    <DropdownItem icon={<Link size={16} />} onClick={() => handleCopyLink(file)}>
                                                        Copy Link
                                                    </DropdownItem>
                                                    <DropdownItem icon={<Edit size={16} />} onClick={() => handleRename(file)}>
                                                        Rename
                                                    </DropdownItem>
                                                    <DropdownDivider />
                                                    <DropdownItem icon={<Trash2 size={16} />} onClick={() => handleDelete(file)} danger>
                                                        Delete
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Files;
