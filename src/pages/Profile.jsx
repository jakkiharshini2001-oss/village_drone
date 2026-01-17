import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../supabaseClient';
import PageTransition from '../components/PageTransition';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Profile = () => {
    const { user } = useAuth();
    const { t } = useLanguage();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editPhone, setEditPhone] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchProfile = async () => {
            if (user) {
                setLoading(true);
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();

                if (error) {
                    console.error('Error fetching profile:', error);
                } else {
                    setProfile(data);
                    setEditName(data?.name || '');
                    setEditPhone(data?.phone_number || '');
                }
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user]);

    const handleSave = async () => {
        if (!user) return;

        try {
            setMessage({ type: 'info', text: 'Saving...' });

            // Use upsert to handle case where profile row might not exist
            const { error } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    name: editName,
                    phone_number: editPhone,
                    email: user.email // Ensure email is also in the row if needed
                }, { onConflict: 'id' });

            if (error) {
                console.error('Supabase Error:', error);
                throw error;
            } else {
                setMessage({ type: 'success', text: t('update_success') });
            }

            setProfile({ ...profile, name: editName, phone_number: editPhone });
            setIsEditing(false);
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            console.error('Error updating profile:', error);
            setMessage({ type: 'error', text: `${t('update_error')}: ${error.message}` });
            alert(`Error: ${error.message}`); // Direct alert to ensure user sees it
            setTimeout(() => setMessage({ type: '', text: '' }), 5000);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
            </div>
        );
    }

    return (
        <PageTransition>
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    {message.text && (
                        <div className={`mb-4 p-4 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-green-600 to-green-700 h-32 relative">
                            <div className="absolute -bottom-12 left-8">
                                <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
                                    <div className="w-full h-full bg-green-100 rounded-full flex items-center justify-center">
                                        <span className="text-3xl font-bold text-green-700">
                                            {(isEditing ? editName : profile?.name)?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-16 pb-8 px-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="text-3xl font-bold text-gray-900 border-b border-green-500 focus:outline-none bg-transparent"
                                            placeholder={t('full_name')}
                                        />
                                    ) : (
                                        <h1 className="text-3xl font-bold text-gray-900">{profile?.name || t('user')}</h1>
                                    )}
                                    <p className="text-gray-500 mt-1">{user?.email}</p>
                                </div>
                                <div className="flex gap-2">
                                    {isEditing ? (
                                        <>
                                            <button
                                                onClick={() => {
                                                    setIsEditing(false);
                                                    setEditName(profile?.name || '');
                                                    setEditPhone(profile?.phone_number || '');
                                                }}
                                                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition shadow-sm"
                                            >
                                                {t('cancel')}
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md"
                                            >
                                                {t('save')}
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md"
                                        >
                                            {t('edit_profile')}
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">{t('user_details')}</h2>

                                    <div>
                                        <label className="text-sm font-medium text-gray-500 block">{t('full_name')}</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className="mt-1 w-full text-lg text-gray-900 font-medium border-b border-gray-200 focus:border-green-500 focus:outline-none bg-transparent py-1"
                                            />
                                        ) : (
                                            <p className="mt-1 text-lg text-gray-900 font-medium">{profile?.name || 'Not provided'}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-gray-500 block">Email</label>
                                        <p className="mt-1 text-lg text-gray-900 font-medium">{user?.email}</p>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-gray-500 block">{t('phone_number')}</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={editPhone}
                                                onChange={(e) => setEditPhone(e.target.value)}
                                                className="mt-1 w-full text-lg text-gray-900 font-medium border-b border-gray-200 focus:border-green-500 focus:outline-none bg-transparent py-1"
                                                placeholder="Enter phone number"
                                            />
                                        ) : (
                                            <p className="mt-1 text-lg text-gray-900 font-medium">{profile?.phone_number || 'Not provided'}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 italic">
                                    <p className="text-gray-600">
                                        {t('profile_welcome')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </PageTransition>
    );
};

export default Profile;
