import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { X, Mail, Send, Check, AlertCircle } from 'lucide-react';

const InviteClientModal = ({ isOpen, onClose, portalId }) => {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('CLIENT');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [token, setToken] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await api.post('invitations/', {
                email,
                role,
                portal: portalId
            });
            setToken(response.data.token);
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send invitation.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden relative shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <X size={24} />
                </button>

                {!success ? (
                    <div className="p-8">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Invite New Client</h2>
                            <p className="text-gray-500">Send an invitation link to join your portal.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <Mail size={18} />
                                    </span>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="client@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                >
                                    <option value="CLIENT">Client</option>
                                    <option value="ADMIN">Co-Admin</option>
                                </select>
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
                                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                            >
                                {loading ? 'Creating Invitation...' : (
                                    <>
                                        <Send size={18} />
                                        Send Invitation
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="p-8 text-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Invitation Sent!</h2>
                        <p className="text-gray-500 mb-6">The link has been generated. You can manualy copy it below if email is not configured.</p>

                        <div className="bg-gray-50 p-4 rounded-xl text-left border border-gray-200 break-all mb-6">
                            <p className="text-xs font-mono text-gray-600">
                                {window.location.origin}/accept-invite?token={token}
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all"
                        >
                            Got it
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InviteClientModal;
