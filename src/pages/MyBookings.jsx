import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { servicesData } from '../data/servicesData';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const BookingCard = ({ booking, handleCancelBooking, handleConfirmBooking, handleDeleteBooking, t, language, processingIds }) => {
    const currentServicesData = servicesData[language] || servicesData['en'];
    const service = currentServicesData[booking.service_id] || servicesData['en'][booking.service_id];
    let variantName = booking.variant_id;
    let price = '';
    let vendorName = booking.vendor_id || 'Not Assigned';

    if (service) {
        const variant = service.variants.find(v => v.id === booking.variant_id);
        if (variant) {
            variantName = variant.name;
            price = variant.price;
        }

        if (service.vendors) {
            const vendor = service.vendors.find(v => v.id === booking.vendor_id);
            if (vendor) {
                vendorName = vendor.name;
            }
        }
    }

    const isCancelled = booking.status === 'cancelled';

    return (
        <div key={booking.id} className="group bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 mb-6 animate-fade-up">
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center relative overflow-hidden">
                {/* Visual Accent */}
                <div className={`absolute top-0 left-0 w-1.5 h-full ${isCancelled ? 'bg-rose-400' : 'bg-agri-green'}`}></div>

                {/* Delete Icon for Cancelled Bookings */}
                {isCancelled && (
                    <button
                        onClick={() => handleDeleteBooking(booking.id)}
                        disabled={processingIds?.has(booking.id)}
                        className="absolute top-4 right-4 p-2 rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100 hover:text-rose-600 transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Delete booking history"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                )}

                <div className="flex-grow">
                    <div className="flex items-center gap-4 mb-4">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${isCancelled ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            }`}>
                            {booking.status === 'confirmed' ? t('status_confirmed') : isCancelled ? t('status_cancelled') : 'Pending'}
                        </span>
                        <span className="text-slate-400 text-xs font-bold tracking-tighter">ID: {booking.id.slice(0, 8).toUpperCase()}</span>
                    </div>

                    <h3 className="text-2xl font-black text-slate-800 mb-2 tracking-tight group-hover:text-agri-green transition-colors">
                        {service ? service.title : booking.service_id}
                    </h3>
                    <p className="text-slate-500 font-bold text-sm mb-6 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                        {variantName}
                        {vendorName !== 'Not Assigned' && (
                            <>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                <span className="text-agri-green">Professional: {vendorName}</span>
                            </>
                        )}
                    </p>

                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">{t('booking_date')}</p>
                            <p className="font-bold text-slate-700">{booking.service_date}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">{t('service_time')}</p>
                            <p className="font-bold text-slate-700">{booking.service_time}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">{t('price')}</p>
                            <p className="font-black text-agri-green text-lg">{price}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">{t('customer_details')}</p>
                            <p className="font-bold text-slate-700">{booking.customer_name}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Professional</p>
                            <p className="font-bold text-agri-green">{vendorName}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Contact</p>
                            <p className="font-bold text-slate-700">{booking.phone_number}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 min-w-[200px]">
                    {booking.status === 'pending' && (
                        <button
                            onClick={() => handleConfirmBooking(booking.id)}
                            disabled={processingIds?.has(booking.id)}
                            className="premium-button px-8 py-4 bg-agri-green text-white font-black rounded-2xl hover:bg-agri-dark-green shadow-xl shadow-agri-green/20 w-full text-sm transition-all"
                        >
                            {processingIds?.has(booking.id) ? 'Processing...' : t('confirm_booking')}
                        </button>
                    )}

                    {!isCancelled && (
                        <button
                            onClick={() => handleCancelBooking(booking.id)}
                            disabled={processingIds?.has(booking.id)}
                            className={`premium-button px-8 py-4 bg-white border border-rose-100 text-rose-600 font-black rounded-2xl hover:bg-rose-50 hover:border-rose-200 shadow-sm w-full text-sm transition-all ${booking.status === 'confirmed' ? 'opacity-100' : 'opacity-70'} ${processingIds?.has(booking.id) ? 'cursor-not-allowed opacity-50' : ''}`}
                        >
                            {processingIds?.has(booking.id) ? 'Cancelling...' : t('cancel_booking')}
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-slate-50/50 px-10 py-5 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Booked on {new Date(booking.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                </div>
            </div>
        </div>
    );
};

const AccordionItem = ({ title, isOpen, onToggle, children, count }) => {
    return (
        <div className={`transition-all duration-500 ${isOpen ? 'mb-10' : 'mb-4'}`}>
            <button
                onClick={onToggle}
                className={`w-full px-8 py-6 flex items-center justify-between rounded-[2rem] transition-all duration-500 border ${isOpen
                    ? 'bg-slate-900 border-slate-900 shadow-2xl shadow-slate-900/20'
                    : 'bg-white border-slate-100 hover:border-agri-green hover:shadow-lg'
                    }`}
            >
                <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-colors ${isOpen ? 'bg-agri-green text-white rotate-6' : 'bg-slate-50 text-slate-400'
                        }`}>
                        {count}
                    </div>
                    <h2 className={`text-xl font-black tracking-tight transition-colors ${isOpen ? 'text-white' : 'text-slate-800'}`}>
                        {title}
                    </h2>
                </div>
                <div className={`p-2 rounded-xl transition-all duration-500 ${isOpen ? 'bg-white/10 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </button>

            {isOpen && (
                <div className="mt-8 px-4 animate-fade-up">
                    {children}
                </div>
            )}
        </div>
    );
};

const MyBookings = () => {
    const { t, language } = useLanguage();
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openSection, setOpenSection] = useState('confirmed');
    const [processingIds, setProcessingIds] = useState(new Set());

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
            return;
        }

        if (user) {
            fetchBookings();
        }
    }, [user, authLoading, navigate]);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('bookings')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setBookings(data || []);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    // [NEW] Real-time listener for booking updates
    useEffect(() => {
        if (!user) return;

        const subscription = supabase
            .channel(`user_bookings_${user.id}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookings',
                    filter: `user_id=eq.${user.id}`
                },
                (payload) => {
                    console.log('Real-time update received:', payload);

                    if (payload.eventType === 'INSERT') {
                        setBookings(prev => [payload.new, ...prev]);
                    } else if (payload.eventType === 'UPDATE') {
                        setBookings(prev => prev.map(booking =>
                            booking.id === payload.new.id ? payload.new : booking
                        ));
                    } else if (payload.eventType === 'DELETE') {
                        setBookings(prev => prev.filter(booking => booking.id !== payload.old.id));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, [user]);

    const handleCancelBooking = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;

        // Optimistic Update
        const previousBookings = [...bookings];
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
        setProcessingIds(prev => new Set(prev).add(id));

        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: 'cancelled' })
                .eq('id', id)
                .eq('user_id', user.id);

            if (error) throw error;
        } catch (error) {
            console.error('Error cancelling booking:', error);
            // Revert on failure
            setBookings(previousBookings);
            alert('Failed to cancel booking: ' + error.message);
        } finally {
            setProcessingIds(prev => {
                const next = new Set(prev);
                next.delete(id);
                return next;
            });
        }
    };

    const handleConfirmBooking = async (id) => {
        try {
            const { data, error } = await supabase
                .from('bookings')
                .update({ status: 'confirmed' })
                .eq('id', id)
                .eq('user_id', user.id)
                .select();

            if (error) throw error;

            // Note: Real-time listener will update the state
        } catch (error) {
            console.error('Error confirming booking:', error);
            alert('Failed to confirm booking: ' + error.message);
        }
    };

    const handleDeleteBooking = async (id) => {
        if (!window.confirm('Are you sure you want to permanently delete this booking from your history?')) return;

        const previousBookings = [...bookings];
        setBookings(prev => prev.filter(b => b.id !== id));
        setProcessingIds(prev => new Set(prev).add(id));

        try {
            console.log('Attempting to delete booking:', id);
            const { data, error } = await supabase
                .from('bookings')
                .delete()
                .eq('id', id)
                .eq('user_id', user.id)
                .select();

            if (error) {
                console.error('Supabase delete error:', error);
                throw error;
            }

            console.log('Successfully deleted booking:', data);
            // Success - the real-time listener will handle the update
        } catch (error) {
            console.error('Error deleting booking:', error);
            setBookings(previousBookings);
            alert('Failed to delete booking: ' + error.message);
        } finally {
            setProcessingIds(prev => {
                const next = new Set(prev);
                next.delete(id);
                return next;
            });
        }
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-agri-green"></div>
            </div>
        );
    }

    const confirmedBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
    const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
                <Header />

                <main className="flex-grow container mx-auto px-4 py-12">
                    <div className="max-w-5xl mx-auto">
                        <h1 className="text-3xl font-bold text-gray-800 mb-8">{t('my_bookings')}</h1>

                        {bookings.length === 0 ? (
                            <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100">
                                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                <p className="text-gray-500 text-lg">{t('no_bookings')}</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <AccordionItem
                                    title={t('confirmed_bookings')}
                                    count={confirmedBookings.length}
                                    isOpen={openSection === 'confirmed'}
                                    onToggle={() => toggleSection('confirmed')}
                                >
                                    {confirmedBookings.length > 0 ? (
                                        confirmedBookings.map(booking => (
                                            <BookingCard
                                                key={booking.id}
                                                booking={booking}
                                                handleCancelBooking={handleCancelBooking}
                                                handleConfirmBooking={handleConfirmBooking}
                                                handleDeleteBooking={handleDeleteBooking}
                                                t={t}
                                                language={language}
                                                processingIds={processingIds}
                                            />
                                        ))
                                    ) : (
                                        <p className="text-center text-gray-500 py-4">No confirmed bookings.</p>
                                    )}
                                </AccordionItem>

                                <AccordionItem
                                    title={t('cancelled_bookings')}
                                    count={cancelledBookings.length}
                                    isOpen={openSection === 'cancelled'}
                                    onToggle={() => toggleSection('cancelled')}
                                >
                                    {cancelledBookings.length > 0 ? (
                                        cancelledBookings.map(booking => (
                                            <BookingCard
                                                key={booking.id}
                                                booking={booking}
                                                handleCancelBooking={handleCancelBooking}
                                                handleConfirmBooking={handleConfirmBooking}
                                                handleDeleteBooking={handleDeleteBooking}
                                                t={t}
                                                language={language}
                                                processingIds={processingIds}
                                            />
                                        ))
                                    ) : (
                                        <p className="text-center text-gray-500 py-4">No cancelled bookings.</p>
                                    )}
                                </AccordionItem>
                            </div>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </PageTransition>
    );
};

export default MyBookings;
