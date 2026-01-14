import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { MessageSquare, Paperclip, Send, Clock, User } from 'lucide-react';

const ActivityFeed = () => {
    const [updates, setUpdates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState({});

    useEffect(() => {
        fetchUpdates();
    }, []);

    const fetchUpdates = async () => {
        try {
            const response = await api.get('updates/');
            setUpdates(response.data);
        } catch (error) {
            console.error('Failed to fetch updates', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddComment = async (updateId) => {
        if (!newComment[updateId]?.trim()) return;
        try {
            await api.post('comments/', {
                update: updateId,
                content: newComment[updateId]
            });
            setNewComment({ ...newComment, [updateId]: '' });
            fetchUpdates(); // Refresh the feed
        } catch (error) {
            console.error('Failed to add comment', error);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 p-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (updates.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
                <MessageSquare className="mx-auto text-gray-300 mb-4" size={48} />
                <h3 className="text-lg font-bold text-gray-700">No Updates Yet</h3>
                <p className="text-gray-500">Project updates will appear here.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {updates.map((update) => (
                <div key={update.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                    {/* Update Header */}
                    <div className="p-5 border-b border-gray-100">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                                    <User size={20} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">{update.author_name || 'Team Member'}</p>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Clock size={14} />
                                        {formatDate(update.created_at)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Update Content */}
                    <div className="p-5">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{update.title}</h3>
                        <p className="text-gray-600 whitespace-pre-wrap">{update.content}</p>

                        {update.attachment && (
                            <a
                                href={update.attachment}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                                <Paperclip size={16} />
                                View Attachment
                            </a>
                        )}
                    </div>

                    {/* Comments Section */}
                    {update.comments && update.comments.length > 0 && (
                        <div className="px-5 pb-3 border-t border-gray-100 pt-4 space-y-3">
                            <h4 className="text-sm font-semibold text-gray-500 uppercase">Comments</h4>
                            {update.comments.map((comment) => (
                                <div key={comment.id} className="flex gap-3 items-start">
                                    <div className="w-8 h-8 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center text-xs font-bold">
                                        {comment.author_name?.[0]?.toUpperCase() || 'U'}
                                    </div>
                                    <div className="bg-gray-50 rounded-lg px-3 py-2 flex-1">
                                        <p className="text-sm font-semibold text-gray-700">{comment.author_name}</p>
                                        <p className="text-sm text-gray-600">{comment.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Add Comment */}
                    <div className="px-5 pb-5 flex gap-2">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            value={newComment[update.id] || ''}
                            onChange={(e) => setNewComment({ ...newComment, [update.id]: e.target.value })}
                            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            onKeyPress={(e) => e.key === 'Enter' && handleAddComment(update.id)}
                        />
                        <button
                            onClick={() => handleAddComment(update.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ActivityFeed;
