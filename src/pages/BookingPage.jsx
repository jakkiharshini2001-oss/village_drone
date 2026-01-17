import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../supabaseClient'
import { servicesData } from '../data/servicesData'
import PageTransition from '../components/PageTransition'

const BookingPage = () => {
    const { serviceId, variantId, vendorId } = useParams()
    const { t, language } = useLanguage()
    const { user, loading: authLoading } = useAuth()
    const navigate = useNavigate()

    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState(null)
    const [bookedDatesInfo, setBookedDatesInfo] = useState([]) // [NEW] Store dates with user info
    const [showConflictModal, setShowConflictModal] = useState(false)
    const [showSuccessModal, setShowSuccessModal] = useState(false)
    const [conflictType, setConflictType] = useState(null)
    const [existingBookingId, setExistingBookingId] = useState(null)
    const [viewDate, setViewDate] = useState(new Date()) // [NEW] For calendar navigation

    // Form states
    const [formData, setFormData] = useState({
        customerName: '',
        phoneNumber: '',
        serviceDate: '',
        serviceTime: '09:00 AM', // Updated default
        location: '',
        acres: '',
        specialRequirements: ''
    })

    // Separate states for AM/PM logic
    const [timeConfig, setTimeConfig] = useState({
        hour: '09',
        minute: '00',
        period: 'AM'
    })

    const currentServicesData = servicesData[language] || servicesData['en']
    const service = currentServicesData[serviceId] || servicesData['en'][serviceId]
    const variant = service?.variants.find(v => v.id === variantId)
    const vendor = service?.vendors?.find(v => v.id === vendorId)

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login', { state: { from: `/booking/${serviceId}/${variantId}/${vendorId}`, message: t('login_required') } })
        }
    }, [user, authLoading, navigate, serviceId, variantId, vendorId, t])

    // [NEW] Fetch booked dates with user_id on mount
    useEffect(() => {
        const fetchBookedDates = async () => {
            if (!serviceId || !variantId) return

            try {
                console.log('Fetching booked dates for:', { serviceId, variantId });
                const { data, error } = await supabase
                    .from('bookings')
                    .select('id, service_date, user_id, variant_id, vendor_id')
                    .eq('service_id', serviceId)
                    .eq('vendor_id', vendorId)
                    .in('status', ['confirmed', 'pending'])

                if (error) {
                    console.error('Error fetching booked dates:', error);
                    throw error;
                }

                console.log('Fetched booked dates:', data);
                if (data) {
                    setBookedDatesInfo(data)
                } else {
                    setBookedDatesInfo([])
                }
            } catch (err) {
                console.error('Error fetching booked dates:', err)
                setBookedDatesInfo([])
            }
        }

        fetchBookedDates()

        // [NEW] Real-time listener for availability updates
        const channel = supabase
            .channel(`availability_${serviceId}_${variantId}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookings',
                    filter: `service_id=eq.${serviceId}`
                },
                (payload) => {
                    // Any booking change for this service and vendor matters
                    const isRelevant =
                        (payload.new?.service_id === serviceId && payload.new?.vendor_id === vendorId) ||
                        (payload.old?.service_id === serviceId && payload.old?.vendor_id === vendorId);
                    if (!isRelevant) return;

                    console.log('Real-time availability update:', payload);

                    if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
                        const booking = payload.new;
                        if (['confirmed', 'pending'].includes(booking.status)) {
                            setBookedDatesInfo(prev => {
                                const exists = prev.find(b => b.id === booking.id);
                                if (exists) {
                                    return prev.map(b => b.id === booking.id ? { id: booking.id, service_date: booking.service_date, user_id: booking.user_id } : b);
                                }
                                return [...prev, { id: booking.id, service_date: booking.service_date, user_id: booking.user_id }];
                            });
                        } else {
                            // If status changed to cancelled, remove it from booked dates
                            setBookedDatesInfo(prev => prev.filter(b => b.id !== booking.id));
                        }
                    } else if (payload.eventType === 'DELETE') {
                        setBookedDatesInfo(prev => prev.filter(b => b.id !== payload.old.id));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        }
    }, [serviceId])

    // [NEW] Calendar Logic Helpers
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const days = [];
        // Pad start
        for (let i = 0; i < firstDay; i++) {
            days.push(null);
        }
        // Actual days
        for (let i = 1; i <= daysInMonth; i++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            days.push({
                day: i,
                dateStr: dateStr,
                isToday: dateStr === new Date().toISOString().split('T')[0],
                isPast: new Date(dateStr) < new Date(new Date().setHours(0, 0, 0, 0))
            });
        }
        return days;
    };

    const handleMonthChange = (offset) => {
        setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() + offset)));
    };

    const handleDateSelect = (dateStr, isBooked, isSelf) => {
        if (isBooked && !isSelf) {
            setConflictType('other');
            setShowConflictModal(true);
            return;
        }
        setFormData(prev => ({ ...prev, serviceDate: dateStr }));
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target
        // [NEW] Validate date selection immediately
        if (id === 'serviceDate') {
            console.log('Date selected:', value);
            console.log('Booked dates info:', bookedDatesInfo);
            const existing = bookedDatesInfo.find(b => b.service_date === value)
            console.log('Existing booking found:', existing);
            if (existing) {
                if (existing.user_id === user.id) {
                    setExistingBookingId(existing.id)
                    setConflictType('self')
                    setShowConflictModal(true)
                    setError(t('service_already_booked_by_you'))
                    console.log('User already booked this date');
                } else {
                    setConflictType('other')
                    setShowConflictModal(true)
                    setError(t('service_not_available'))
                    console.log('Date booked by another user');
                }
            } else {
                setError(null)
                console.log('Date is available');
            }
        }
        setFormData(prev => ({ ...prev, [id]: value }))
    }

    const handleTimeChange = (field, value) => {
        const newConfig = { ...timeConfig, [field]: value };
        const newTime = `${newConfig.hour}:${newConfig.minute} ${newConfig.period}`;

        setTimeConfig(newConfig);
        setFormData(prev => ({ ...prev, serviceTime: newTime }));
    }

    const handleCancelExisting = async () => {
        if (!existingBookingId) return

        setIsSubmitting(true)
        try {
            const { error: cancelError } = await supabase
                .from('bookings')
                .update({ status: 'cancelled' })
                .eq('id', existingBookingId)
                .eq('user_id', user.id)

            if (cancelError) throw cancelError

            // Clear modal and error
            setShowConflictModal(false)
            setConflictType(null)
            setExistingBookingId(null)
            setError(null)

            // Refresh booked dates
            setBookedDatesInfo(prev => prev.filter(b => b.id !== existingBookingId))

            // Optional: alert success
            alert('Existing booking cancelled. You can now book this date.')
        } catch (err) {
            console.error('Cancellation error:', err)
            alert('Failed to cancel existing booking.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        // [NEW] Final validation before submission
        const existing = bookedDatesInfo.find(b => b.service_date === formData.serviceDate)
        if (existing) {
            if (existing.user_id === user.id) {
                setConflictType('self')
                setShowConflictModal(true)
                setError(t('service_already_booked_by_you'))
            } else {
                setConflictType('other')
                setShowConflictModal(true)
                setError(t('service_not_available'))
            }
            return
        }

        setIsSubmitting(true)

        try {
            // [NEW] Double check server-side race condition
            const { data: existingBookings, error: checkError } = await supabase
                .from('bookings')
                .select('id, user_id')
                .eq('service_id', serviceId)
                .eq('vendor_id', vendorId)
                .eq('service_date', formData.serviceDate)
                .in('status', ['confirmed', 'pending'])

            if (checkError) {
                console.error('Error checking existing bookings:', checkError);
            }

            const existingBooking = existingBookings && existingBookings.length > 0 ? existingBookings[0] : null;

            if (existingBooking) {
                if (existingBooking.user_id === user.id) {
                    setConflictType('self')
                    setShowConflictModal(true)
                    setError(t('service_already_booked_by_you'))
                    setExistingBookingId(existingBooking.id)
                } else {
                    setConflictType('other')
                    setShowConflictModal(true)
                    setError(t('service_not_available'))
                }
                // Refresh booked dates
                setBookedDatesInfo(prev => [...prev.filter(b => b.id !== existingBooking.id), existingBooking])
                setIsSubmitting(false)
                return
            }

            const { error: dbError } = await supabase
                .from('bookings')
                .insert([
                    {
                        user_id: user.id,
                        service_id: serviceId,
                        variant_id: variantId,
                        vendor_id: vendorId,
                        customer_name: formData.customerName,
                        phone_number: formData.phoneNumber,
                        location: formData.location,
                        service_date: formData.serviceDate,
                        service_time: formData.serviceTime,
                        acres: parseFloat(formData.acres),
                        special_requirements: formData.specialRequirements,
                        status: 'confirmed'
                    }
                ])

            if (dbError) throw dbError

            setShowSuccessModal(true) // [NEW] Show success popup
            setIsSubmitted(true) // Keep this to render success state if needed, or just handle via modal
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } catch (err) {
            console.error('Booking error:', err)
            setError(t('booking_error'))
        } finally {
            setIsSubmitting(false)
        }
    }

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-agri-green"></div>
            </div>
        )
    }

    if (!user) return null

    if (!service || !variant) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-2xl font-bold mb-4">{t('booking_error')}</h1>
                <Link to="/services" className="text-agri-green font-bold">{t('back_services')}</Link>
            </div>
        )
    }

    return (
        <PageTransition>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />

                <main className="flex-grow container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto">
                        {isSubmitted ? (
                            <div className="bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-100 animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-agri-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-agri-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('booking_success')}</h1>
                                {vendor && (
                                    <p className="text-agri-green font-bold text-lg mb-6 flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Booked with {vendor.name}
                                    </p>
                                )}
                                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                    Our team will contact you shortly on your provided phone number to confirm the details.
                                </p>
                                <Link to="/services" className="inline-block px-8 py-4 bg-agri-green text-white font-bold rounded-xl hover:bg-agri-dark-green transition-colors">
                                    {t('back_services')}
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Left: Summary */}
                                <div className="space-y-6">
                                    <Link to={`/services/${serviceId}`} className="inline-flex items-center gap-2 text-agri-green font-bold text-sm hover:underline mb-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                        </svg>
                                        Edit Selection
                                    </Link>
                                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                                        <div className="h-48 relative">
                                            <img src={variant.image} alt={variant.name} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                                <h2 className="text-white font-bold text-xl">{variant.name}</h2>
                                            </div>
                                        </div>
                                        <div className="p-8 space-y-6">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">{t('booking_summary')}</p>
                                                <div className="flex justify-between items-center py-3 border-b border-gray-50">
                                                    <span className="text-gray-600">{t('services')}</span>
                                                    <span className="font-bold text-gray-800">{service.title}</span>
                                                </div>
                                                <div className="flex justify-between items-center py-3 border-b border-gray-50">
                                                    <span className="text-gray-600">Option</span>
                                                    <span className="font-bold text-gray-800">{variant.name}</span>
                                                </div>
                                                <div className="flex justify-between items-center py-3">
                                                    <span className="text-gray-600">Rate</span>
                                                    <span className="text-agri-green font-black text-xl">{variant.price}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">{t('features')}</p>
                                                {variant.features.slice(0, 3).map((f, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                                        <svg className="w-4 h-4 text-agri-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                        {f}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Selected Vendor Card [NEW] */}
                                    {vendor && (
                                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                                            <p className="text-xs text-gray-500 uppercase font-black tracking-widest mb-4">Professional Vendor</p>
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <img src={vendor.image} alt={vendor.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-agri-green/20" />
                                                    <div className="absolute -bottom-1 -right-1 bg-agri-green text-white p-1 rounded-full text-[8px]">
                                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-800">{vendor.name}</h3>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs font-bold text-agri-green bg-agri-green/10 px-2 py-0.5 rounded-md">{vendor.experience} Exp</span>
                                                        <span className="text-xs font-bold text-gray-400">⭐ {vendor.rating}</span>
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1 font-medium">{vendor.specialty}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Right: Form */}
                                <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-8">{t('customer_details')}</h2>

                                    {error && (
                                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 italic font-bold">
                                            {error}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 ml-1">{t('full_name')}</label>
                                                <input
                                                    id="customerName"
                                                    type="text"
                                                    value={formData.customerName}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all"
                                                    required
                                                    placeholder="Enter your name"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 ml-1">{t('phone_number')}</label>
                                                <input
                                                    id="phoneNumber"
                                                    type="tel"
                                                    value={formData.phoneNumber}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all"
                                                    required
                                                    placeholder="Enter phone number"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 ml-1">{t('service_location')}</label>
                                                <input
                                                    id="location"
                                                    type="text"
                                                    value={formData.location}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all"
                                                    required
                                                    placeholder="Enter village/area name"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-4">
                                                    <label className="text-sm font-bold text-gray-700 ml-1">{t('service_date')}</label>

                                                    {/* [NEW] Custom Visual Calendar */}
                                                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                                                        {/* Calendar Header */}
                                                        <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-100">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleMonthChange(-1)}
                                                                className="p-2 hover:bg-white rounded-xl transition-colors text-slate-400 hover:text-agri-green"
                                                            >
                                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                                            </button>
                                                            <h4 className="font-bold text-slate-800 capitalize">
                                                                {viewDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                                                            </h4>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleMonthChange(1)}
                                                                className="p-2 hover:bg-white rounded-xl transition-colors text-slate-400 hover:text-agri-green"
                                                            >
                                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                                            </button>
                                                        </div>

                                                        {/* Calendar Grid */}
                                                        <div className="p-4">
                                                            <div className="grid grid-cols-7 mb-2">
                                                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                                                                    <div key={d} className="text-[10px] font-black text-slate-400 text-center uppercase tracking-tighter">{d}</div>
                                                                ))}
                                                            </div>
                                                            <div className="grid grid-cols-7 gap-1">
                                                                {getDaysInMonth(viewDate).map((day, idx) => {
                                                                    if (!day) return <div key={`empty-${idx}`} />;

                                                                    const booking = bookedDatesInfo.find(b => b.service_date === day.dateStr);
                                                                    const isBooked = !!booking;
                                                                    const isSelf = booking?.user_id === user.id;
                                                                    const isSelected = formData.serviceDate === day.dateStr;

                                                                    return (
                                                                        <button
                                                                            key={day.dateStr}
                                                                            type="button"
                                                                            disabled={day.isPast}
                                                                            onClick={() => handleDateSelect(day.dateStr, isBooked, isSelf)}
                                                                            className={`
                                                                                relative flex flex-col items-center justify-center p-2 rounded-xl text-sm font-bold transition-all
                                                                                ${day.isPast ? 'text-slate-200 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
                                                                                ${isSelected ? 'bg-agri-green text-white shadow-lg shadow-agri-green/20 z-10' : ''}
                                                                                ${!isSelected && isSelf ? 'bg-amber-50 text-amber-600 border border-amber-200' : ''}
                                                                                ${!isSelected && isBooked && !isSelf ? 'bg-red-50 text-red-300 border border-red-100 border-dashed opacity-70' : ''}
                                                                                ${!isSelected && !isBooked && !day.isPast ? 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent' : ''}
                                                                            `}
                                                                        >
                                                                            {day.day}
                                                                            {isBooked && !isSelected && (
                                                                                <span className={`absolute bottom-1 w-1 h-1 rounded-full ${isSelf ? 'bg-amber-400' : 'bg-red-400'}`}></span>
                                                                            )}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>

                                                        {/* Legend */}
                                                        <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-center">
                                                            <div className="flex items-center gap-1.5">
                                                                <div className="w-2 h-2 rounded-full bg-slate-200 border border-slate-300"></div>
                                                                <span className="text-[10px] font-bold text-slate-500 uppercase">Available</span>
                                                            </div>
                                                            <div className="flex items-center gap-1.5">
                                                                <div className="w-2 h-2 rounded-full bg-red-400 opacity-70"></div>
                                                                <span className="text-[10px] font-bold text-slate-500 uppercase">Booked</span>
                                                            </div>
                                                            <div className="flex items-center gap-1.5">
                                                                <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                                                                <span className="text-[10px] font-bold text-slate-500 uppercase">Yours</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Conflict Hint */}
                                                    {formData.serviceDate && bookedDatesInfo.find(b => b.service_date === formData.serviceDate) && (
                                                        <div className="p-3 bg-red-50 rounded-xl border border-red-100 flex items-start gap-2">
                                                            <svg className="w-4 h-4 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            <p className="text-xs text-red-600 font-bold leading-tight">
                                                                {bookedDatesInfo.find(b => b.service_date === formData.serviceDate).user_id === user.id
                                                                    ? t('service_already_booked_by_you')
                                                                    : t('service_not_available')}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-bold text-gray-700 ml-1">{t('service_time')}</label>
                                                    <div className="flex gap-2 items-center">
                                                        <select
                                                            value={timeConfig.hour}
                                                            onChange={(e) => handleTimeChange('hour', e.target.value)}
                                                            className="w-full px-3 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all text-sm font-bold text-gray-800"
                                                        >
                                                            {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(h => (
                                                                <option key={h} value={h}>{h}</option>
                                                            ))}
                                                        </select>
                                                        <span className="text-2xl font-bold text-gray-400 px-1">:</span>
                                                        <select
                                                            value={timeConfig.minute}
                                                            onChange={(e) => handleTimeChange('minute', e.target.value)}
                                                            className="w-full px-3 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all text-sm font-bold text-gray-800"
                                                        >
                                                            {['00', '15', '30', '45'].map(m => (
                                                                <option key={m} value={m}>{m}</option>
                                                            ))}
                                                        </select>
                                                        <select
                                                            value={timeConfig.period}
                                                            onChange={(e) => handleTimeChange('period', e.target.value)}
                                                            className="w-24 px-3 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all text-sm font-bold bg-slate-50 text-gray-800"
                                                        >
                                                            <option value="AM">AM</option>
                                                            <option value="PM">PM</option>
                                                        </select>
                                                    </div>
                                                    <div className="mt-2 px-4 py-2.5 bg-agri-green/5 rounded-xl border border-agri-green/20">
                                                        <p className="text-sm">
                                                            <span className="text-gray-600 font-medium">Selected: </span>
                                                            <span className="text-agri-green font-black text-base">{formData.serviceTime}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 ml-1">{t('acres')}</label>
                                                <input
                                                    id="acres"
                                                    type="number"
                                                    step="0.1"
                                                    value={formData.acres}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all"
                                                    required
                                                    placeholder="e.g. 5.5"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 ml-1">{t('special_reqs')}</label>
                                                <textarea
                                                    id="specialRequirements"
                                                    value={formData.specialRequirements}
                                                    onChange={handleInputChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-agri-green focus:ring-4 focus:ring-agri-green/5 transition-all h-32 resize-none"
                                                    placeholder="Tell us about crop type or specific needs..."
                                                ></textarea>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting || !!bookedDatesInfo.find(b => b.service_date === formData.serviceDate)} // [NEW] Disable if date invalid
                                            className={`w-full py-5 bg-agri-green text-white font-bold rounded-2xl shadow-lg shadow-agri-green/30 hover:bg-agri-dark-green hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 ${isSubmitting || !!bookedDatesInfo.find(b => b.service_date === formData.serviceDate) ? 'opacity-70 cursor-not-allowed transform-none shadow-none' : ''}`}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    Processing...
                                                </>
                                            ) : (
                                                t('confirm_booking')
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* [NEW] Status/Conflict Modal */}
                {showConflictModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-zoom-in-sm">
                        <div className="glass-card rounded-[2.5rem] max-w-md w-full overflow-hidden border-white/40">
                            <div className="p-10 text-center">
                                <div className={`w-20 h-20 ${conflictType === 'self' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'} rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3 shadow-inner`}>
                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">
                                    {conflictType === 'self' ? t('conflict_modal_title') : 'Date Unavailable'}
                                </h3>
                                <p className="text-slate-600 mb-10 font-medium leading-relaxed">
                                    {conflictType === 'self' ? t('service_already_booked_by_you') : 'This service is not available on this date. Please select another date for your booking.'}
                                </p>
                                <div className="space-y-4">
                                    {conflictType === 'self' ? (
                                        <button
                                            onClick={handleCancelExisting}
                                            disabled={isSubmitting}
                                            className="premium-button w-full py-5 bg-rose-600 text-white font-black rounded-2xl hover:bg-rose-700 shadow-xl shadow-rose-200"
                                        >
                                            {isSubmitting ? 'Cancelling...' : t('cancel_existing')}
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => setShowConflictModal(false)}
                                            className="premium-button w-full py-5 bg-agri-green text-white font-black rounded-2xl shadow-xl shadow-agri-green/20"
                                        >
                                            Try Another Date
                                        </button>
                                    )}
                                    <button
                                        onClick={() => setShowConflictModal(false)}
                                        className="premium-button w-full py-5 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200"
                                    >
                                        {conflictType === 'self' ? 'Choose Another Date' : 'Close'}
                                    </button>
                                </div>
                            </div>
                            {conflictType === 'self' && (
                                <div className="bg-slate-50/50 p-5 border-t border-white/50 text-center">
                                    <Link to="/my-bookings" className="text-agri-green font-black text-sm hover:underline tracking-tight">
                                        {t('view_my_bookings')}
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* [NEW] Success Modal */}
                {showSuccessModal && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-zoom-in-sm">
                        <div className="glass-card rounded-[2.5rem] max-w-md w-full overflow-hidden border-white/40">
                            <div className="p-12 text-center">
                                <div className="w-24 h-24 bg-agri-green/20 rounded-[2rem] flex items-center justify-center mx-auto mb-8 -rotate-3 shadow-inner">
                                    <svg className="w-12 h-12 text-agri-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">Booking Confirmed!</h3>
                                {vendor && (
                                    <div className="flex items-center justify-center gap-2 mb-6 p-3 bg-agri-green/5 rounded-2xl border border-agri-green/10">
                                        <img src={vendor.image} alt={vendor.name} className="w-10 h-10 rounded-xl object-cover" />
                                        <div className="text-left">
                                            <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none mb-1">Professional</p>
                                            <p className="text-agri-green font-bold leading-none">{vendor.name}</p>
                                        </div>
                                    </div>
                                )}
                                <p className="text-slate-600 mb-10 font-medium leading-relaxed">
                                    Your request has been successfully placed. Our team will contact you shortly to finalize the schedule.
                                </p>
                                <div className="space-y-4">
                                    <Link
                                        to="/my-bookings"
                                        className="premium-button w-full py-5 bg-agri-green text-white font-black rounded-2xl block shadow-xl shadow-agri-green/20"
                                    >
                                        {t('view_my_bookings')}
                                    </Link>
                                    <button
                                        onClick={() => navigate('/services')}
                                        className="premium-button w-full py-5 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200"
                                    >
                                        {t('back_services')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <Footer />
            </div>
        </PageTransition>
    )
}

export default BookingPage
