import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import api from '../services/api';
import usePortalTheme from '../hooks/usePortalTheme';
import { Bell, Search, ChevronDown, User, Settings, LogOut, HelpCircle, X, Trash2, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DropdownMenu, DropdownItem, DropdownDivider } from './DropdownMenu';

const Layout = ({ children }) => {
    const [portal, setPortal] = useState(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    // Notification state
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'New payment received', desc: 'Ama Mensah paid GHS 1,500', time: '5 min ago', unread: true },
        { id: 2, title: 'File uploaded', desc: 'Kofi shared a new document', time: '1 hour ago', unread: true },
        { id: 3, title: 'Invoice overdue', desc: 'INV-003 is past due date', time: '2 hours ago', unread: false },
    ]);

    useEffect(() => {
        const fetchPortal = async () => {
            try {
                const response = await api.get('portals/');
                if (response.data.length > 0) {
                    setPortal(response.data[0]);
                }
            } catch (error) {
                console.error('Failed to fetch portal', error);
            }
        };
        fetchPortal();
    }, []);

    // Global ESC key handler
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && searchOpen) {
                setSearchOpen(false);
                setSearchQuery('');
            }
            // Cmd/Ctrl + K to open search
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setSearchOpen(true);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [searchOpen]);

    usePortalTheme(portal);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Notification management
    const markAsRead = (id) => {
        setNotifications(prev =>
            prev.map(notif => notif.id === id ? { ...notif, unread: false } : notif)
        );
    };

    const dismissNotification = (id) => {
        setNotifications(prev => prev.filter(notif => notif.id !== id));
    };

    const clearAllNotifications = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <div className="flex h-screen overflow-hidden" style={{ fontFamily: 'var(--font-family, Inter)' }}>
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
                {/* Modern Header */}
                <header className="h-16 flex items-center justify-between px-8 border-b border-gray-100/50 bg-white/70 backdrop-blur-xl sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <h2 className="text-lg font-semibold text-gray-800">
                            {portal ? portal.name : 'Dashboard'}
                        </h2>
                        <span className="px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">Pro</span>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Search Button */}
                        <button
                            onClick={() => setSearchOpen(true)}
                            className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200"
                        >
                            <Search size={18} />
                            <span className="text-sm hidden md:inline">Search...</span>
                            <kbd className="hidden md:inline px-1.5 py-0.5 text-xs bg-gray-100 rounded">⌘K</kbd>
                        </button>

                        {/* Notifications Dropdown */}
                        <DropdownMenu
                            trigger={
                                <button className="relative p-2.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200">
                                    <Bell size={20} />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                                    )}
                                </button>
                            }
                        >
                            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                                <div>
                                    <p className="font-bold text-gray-900">Notifications</p>
                                    {unreadCount > 0 && (
                                        <p className="text-xs text-gray-500">{unreadCount} unread</p>
                                    )}
                                </div>
                                {notifications.length > 0 && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); clearAllNotifications(); }}
                                        className="text-xs text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                                    >
                                        <Trash2 size={12} />
                                        Clear all
                                    </button>
                                )}
                            </div>
                            {notifications.length === 0 ? (
                                <div className="px-4 py-8 text-center">
                                    <Bell size={32} className="mx-auto text-gray-300 mb-2" />
                                    <p className="text-sm text-gray-500">No notifications</p>
                                </div>
                            ) : (
                                <div className="max-h-64 overflow-y-auto">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="group relative hover:bg-gray-50 transition-colors">
                                            <div className="flex items-start gap-3 px-4 py-3">
                                                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${notif.unread ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{notif.title}</p>
                                                    <p className="text-xs text-gray-500 truncate">{notif.desc}</p>
                                                    <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                                                </div>
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {notif.unread && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); markAsRead(notif.id); }}
                                                            className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                            title="Mark as read"
                                                        >
                                                            <Check size={14} />
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); dismissNotification(notif.id); }}
                                                        className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                                        title="Dismiss"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <div className="px-4 py-2 border-t border-gray-100">
                                <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
                                    View all notifications
                                </button>
                            </div>
                        </DropdownMenu>

                        {/* Divider */}
                        <div className="w-px h-8 bg-gray-200 mx-1"></div>

                        {/* User Profile Dropdown */}
                        <DropdownMenu
                            trigger={
                                <button className="flex items-center gap-3 pl-2 pr-3 py-1.5 hover:bg-gray-100 rounded-xl transition-all duration-200">
                                    <div
                                        className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-lg"
                                        style={{ background: 'linear-gradient(135deg, var(--color-primary), #6366f1)' }}
                                    >
                                        {user?.email?.[0]?.toUpperCase() || portal?.name?.[0] || 'A'}
                                    </div>
                                    <div className="text-left hidden md:block">
                                        <p className="text-sm font-medium text-gray-700">{user?.email?.split('@')[0] || 'Admin'}</p>
                                        <p className="text-xs text-gray-400">Owner</p>
                                    </div>
                                    <ChevronDown size={16} className="text-gray-400 hidden md:block" />
                                </button>
                            }
                        >
                            <div className="px-4 py-3 border-b border-gray-100">
                                <p className="font-medium text-gray-900">{user?.email || 'admin@example.com'}</p>
                                <p className="text-xs text-gray-500">Business Owner</p>
                            </div>
                            <DropdownItem icon={<User size={16} />} onClick={() => navigate('/settings')}>
                                My Profile
                            </DropdownItem>
                            <DropdownItem icon={<Settings size={16} />} onClick={() => navigate('/settings')}>
                                Settings
                            </DropdownItem>
                            <DropdownItem icon={<HelpCircle size={16} />}>
                                Help & Support
                            </DropdownItem>
                            <DropdownDivider />
                            <DropdownItem icon={<LogOut size={16} />} onClick={handleLogout} danger>
                                Sign Out
                            </DropdownItem>
                        </DropdownMenu>
                    </div>
                </header>

                {/* Search Overlay */}
                {searchOpen && (
                    <div
                        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm animate-fade-in"
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    >
                        <div className="max-w-2xl mx-auto mt-20 p-4" onClick={e => e.stopPropagation()}>
                            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
                                <div className="flex items-center gap-4 p-4 border-b">
                                    <Search className="text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search clients, invoices, files..."
                                        className="flex-1 text-lg outline-none"
                                        autoFocus
                                    />
                                    <button
                                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                                        className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <X size={18} className="text-gray-400" />
                                    </button>
                                </div>

                                {searchQuery ? (
                                    <div className="p-4">
                                        <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Quick Actions</p>
                                        <div className="space-y-1">
                                            <button
                                                onClick={() => { navigate('/clients'); setSearchOpen(false); }}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
                                            >
                                                <span className="text-gray-400">→</span>
                                                <span>Search for "{searchQuery}" in Clients</span>
                                            </button>
                                            <button
                                                onClick={() => { navigate('/invoices'); setSearchOpen(false); }}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
                                            >
                                                <span className="text-gray-400">→</span>
                                                <span>Search for "{searchQuery}" in Invoices</span>
                                            </button>
                                            <button
                                                onClick={() => { navigate('/files'); setSearchOpen(false); }}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
                                            >
                                                <span className="text-gray-400">→</span>
                                                <span>Search for "{searchQuery}" in Files</span>
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-4">
                                        <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Recent Searches</p>
                                        <p className="text-sm text-gray-400">No recent searches</p>
                                    </div>
                                )}

                                <div className="px-4 py-3 bg-gray-50 border-t flex items-center justify-between text-xs text-gray-500">
                                    <div className="flex gap-4">
                                        <span><kbd className="px-1 bg-white border rounded">↵</kbd> to select</span>
                                        <span><kbd className="px-1 bg-white border rounded">↑↓</kbd> to navigate</span>
                                    </div>
                                    <span><kbd className="px-1 bg-white border rounded">esc</kbd> to close</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto animate-fade-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
