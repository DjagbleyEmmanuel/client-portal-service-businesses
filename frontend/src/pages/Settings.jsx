import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { Save, Palette, Type, Building, Loader2, CheckCircle, Bell, Shield, Key, Mail, Smartphone, Eye, EyeOff, Lock, AlertTriangle, ToggleLeft, ToggleRight } from 'lucide-react';

const Toggle = ({ enabled, onToggle, label, description }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
        <div>
            <p className="font-medium text-gray-900">{label}</p>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <button
            onClick={onToggle}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
        >
            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${enabled ? 'translate-x-6' : 'translate-x-1'}`}></div>
        </button>
    </div>
);

const Settings = () => {
    const [portal, setPortal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState('branding');

    // Branding state
    const [name, setName] = useState('');
    const [primaryColor, setPrimaryColor] = useState('#3B82F6');
    const [secondaryColor, setSecondaryColor] = useState('#10B981');
    const [fontFamily, setFontFamily] = useState('Inter');

    // Notification state
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [paymentAlerts, setPaymentAlerts] = useState(true);
    const [clientActivity, setClientActivity] = useState(true);
    const [marketingEmails, setMarketingEmails] = useState(false);

    // Security state
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
    const [passwordError, setPasswordError] = useState('');

    useEffect(() => {
        fetchPortal();
    }, []);

    const fetchPortal = async () => {
        try {
            const response = await api.get('portals/');
            if (response.data.length > 0) {
                const p = response.data[0];
                setPortal(p);
                setName(p.name);
                setPrimaryColor(p.primary_color || '#3B82F6');
                setSecondaryColor(p.secondary_color || '#10B981');
                setFontFamily(p.font_family || 'Inter');
            }
        } catch (error) {
            console.error('Failed to fetch portal', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!portal) return;
        setSaving(true);
        try {
            await api.patch(`portals/${portal.id}/`, {
                name,
                primary_color: primaryColor,
                secondary_color: secondaryColor,
                font_family: fontFamily
            });
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            console.error('Failed to save settings', error);
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordChange = async () => {
        setPasswordError('');

        if (newPassword !== confirmPassword) {
            setPasswordError('Passwords do not match');
            return;
        }

        if (newPassword.length < 8) {
            setPasswordError('Password must be at least 8 characters');
            return;
        }

        setSaving(true);
        try {
            // Simulated API call - in production this would call the actual endpoint
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSaved(true);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            setPasswordError('Failed to update password');
        } finally {
            setSaving(false);
        }
    };

    const handleNotificationSave = async () => {
        setSaving(true);
        try {
            // Simulated API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            console.error('Failed to save notification settings');
        } finally {
            setSaving(false);
        }
    };

    const tabs = [
        { id: 'branding', label: 'Branding', icon: <Palette size={20} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
        { id: 'security', label: 'Security', icon: <Shield size={20} /> },
    ];

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="animate-spin text-blue-600" size={32} />
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-4xl space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                    <p className="text-gray-500 mt-1">Manage your portal preferences and security.</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-gray-100 rounded-2xl w-fit">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* BRANDING TAB */}
                {activeTab === 'branding' && (
                    <div className="space-y-6">
                        {/* Portal Name */}
                        <div className="card-glass p-6 animate-slide-up">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                                    <Building size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Portal Name</h3>
                                    <p className="text-sm text-gray-500">This is the name clients will see</p>
                                </div>
                            </div>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                placeholder="Your Business Name"
                            />
                        </div>

                        {/* Colors */}
                        <div className="card-glass p-6 animate-slide-up stagger-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                                    <Palette size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Brand Colors</h3>
                                    <p className="text-sm text-gray-500">Customize your portal's appearance</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="block text-sm font-semibold text-gray-700">Primary Color</label>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <input
                                            type="color"
                                            value={primaryColor}
                                            onChange={(e) => setPrimaryColor(e.target.value)}
                                            className="w-12 h-12 rounded-lg cursor-pointer border-0 shadow-inner"
                                        />
                                        <input
                                            type="text"
                                            value={primaryColor}
                                            onChange={(e) => setPrimaryColor(e.target.value)}
                                            className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg focus:border-blue-500 outline-none font-mono text-sm"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-sm font-semibold text-gray-700">Secondary Color</label>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <input
                                            type="color"
                                            value={secondaryColor}
                                            onChange={(e) => setSecondaryColor(e.target.value)}
                                            className="w-12 h-12 rounded-lg cursor-pointer border-0 shadow-inner"
                                        />
                                        <input
                                            type="text"
                                            value={secondaryColor}
                                            onChange={(e) => setSecondaryColor(e.target.value)}
                                            className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg focus:border-blue-500 outline-none font-mono text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Preview</p>
                                <div className="flex gap-3">
                                    <div
                                        className="flex-1 h-16 rounded-xl shadow-lg flex items-center justify-center text-white font-bold"
                                        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                                    >
                                        Gradient Preview
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Typography */}
                        <div className="card-glass p-6 animate-slide-up stagger-2">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-green-50 rounded-xl text-green-600">
                                    <Type size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Typography</h3>
                                    <p className="text-sm text-gray-500">Choose your portal's font family</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {['Inter', 'Roboto', 'Open Sans', 'Poppins', 'Montserrat'].map(font => (
                                    <button
                                        key={font}
                                        onClick={() => setFontFamily(font)}
                                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${fontFamily === font
                                                ? 'border-blue-500 bg-blue-50 ring-4 ring-blue-500/20'
                                                : 'border-gray-200 hover:border-gray-300 bg-white'
                                            }`}
                                        style={{ fontFamily: font }}
                                    >
                                        <p className="font-bold text-gray-900">{font}</p>
                                        <p className="text-sm text-gray-500">Aa Bb Cc 123</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Save Button */}
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                        >
                            {saving ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : saved ? (
                                <>
                                    <CheckCircle size={20} />
                                    Changes Saved!
                                </>
                            ) : (
                                <>
                                    <Save size={20} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* NOTIFICATIONS TAB */}
                {activeTab === 'notifications' && (
                    <div className="space-y-6">
                        <div className="card-glass p-6 animate-slide-up">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Email Notifications</h3>
                                    <p className="text-sm text-gray-500">Manage which emails you receive</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Toggle
                                    enabled={emailNotifications}
                                    onToggle={() => setEmailNotifications(!emailNotifications)}
                                    label="Email Notifications"
                                    description="Receive email notifications for important updates"
                                />
                                <Toggle
                                    enabled={paymentAlerts}
                                    onToggle={() => setPaymentAlerts(!paymentAlerts)}
                                    label="Payment Alerts"
                                    description="Get notified when payments are received or overdue"
                                />
                                <Toggle
                                    enabled={clientActivity}
                                    onToggle={() => setClientActivity(!clientActivity)}
                                    label="Client Activity"
                                    description="Notifications when clients upload files or send messages"
                                />
                                <Toggle
                                    enabled={marketingEmails}
                                    onToggle={() => setMarketingEmails(!marketingEmails)}
                                    label="Marketing Emails"
                                    description="Receive tips, product updates, and special offers"
                                />
                            </div>
                        </div>

                        <div className="card-glass p-6 animate-slide-up stagger-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                                    <Smartphone size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Push Notifications</h3>
                                    <p className="text-sm text-gray-500">Browser and mobile push notifications</p>
                                </div>
                            </div>

                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start gap-3">
                                <AlertTriangle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
                                <div>
                                    <p className="font-medium text-yellow-800">Push notifications not enabled</p>
                                    <p className="text-sm text-yellow-700 mt-1">Allow browser notifications to receive real-time alerts.</p>
                                    <button className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 transition-colors">
                                        Enable Notifications
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleNotificationSave}
                            disabled={saving}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-200"
                        >
                            {saving ? <Loader2 className="animate-spin" size={20} /> : saved ? <><CheckCircle size={20} /> Saved!</> : <><Save size={20} /> Save Preferences</>}
                        </button>
                    </div>
                )}

                {/* SECURITY TAB */}
                {activeTab === 'security' && (
                    <div className="space-y-6">
                        {/* Change Password */}
                        <div className="card-glass p-6 animate-slide-up">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-red-50 rounded-xl text-red-600">
                                    <Key size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Change Password</h3>
                                    <p className="text-sm text-gray-500">Update your account password</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                                    <div className="relative">
                                        <input
                                            type={showCurrentPassword ? 'text' : 'password'}
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            className="w-full px-4 py-3 pr-12 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                                    <div className="relative">
                                        <input
                                            type={showNewPassword ? 'text' : 'password'}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="w-full px-4 py-3 pr-12 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New Password</label>
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>

                                {passwordError && (
                                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
                                        {passwordError}
                                    </div>
                                )}

                                <button
                                    onClick={handlePasswordChange}
                                    disabled={saving || !currentPassword || !newPassword || !confirmPassword}
                                    className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                                >
                                    {saving ? <Loader2 className="animate-spin" size={20} /> : <><Lock size={18} /> Update Password</>}
                                </button>
                            </div>
                        </div>

                        {/* Two-Factor Authentication */}
                        <div className="card-glass p-6 animate-slide-up stagger-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-green-50 rounded-xl text-green-600">
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Two-Factor Authentication</h3>
                                    <p className="text-sm text-gray-500">Add an extra layer of security</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${twoFactorEnabled ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Authenticator App</p>
                                        <p className="text-sm text-gray-500">
                                            {twoFactorEnabled ? 'Enabled - Your account is protected' : 'Not enabled'}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${twoFactorEnabled
                                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                        }`}
                                >
                                    {twoFactorEnabled ? 'Disable' : 'Enable'}
                                </button>
                            </div>
                        </div>

                        {/* Active Sessions */}
                        <div className="card-glass p-6 animate-slide-up stagger-2">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-orange-50 rounded-xl text-orange-600">
                                    <Smartphone size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Active Sessions</h3>
                                    <p className="text-sm text-gray-500">Manage devices logged into your account</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                                            <Smartphone size={20} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Current Session</p>
                                            <p className="text-xs text-gray-500">Chrome on Linux • Accra, Ghana</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-green-200 text-green-700 rounded-full text-xs font-bold">Active Now</span>
                                </div>
                            </div>

                            <button className="mt-4 w-full py-3 border-2 border-red-200 text-red-600 rounded-xl font-medium hover:bg-red-50 transition-colors">
                                Sign Out All Other Devices
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Settings;
