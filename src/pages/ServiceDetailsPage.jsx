import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import { servicesData } from '../data/servicesData'
import PageTransition from '../components/PageTransition'

import { supabase } from '../supabaseClient'

const ServiceDetailsPage = () => {
    const { id } = useParams()
    const { t, language } = useLanguage()
    const [selectedVariant, setSelectedVariant] = useState(null)
    const [selectedVendor, setSelectedVendor] = useState(null)
    const [bookedDates, setBookedDates] = useState([]) // [NEW]
    const [loadingAvailability, setLoadingAvailability] = useState(false)

    const currentServices = servicesData[language] || servicesData['en']
    const service = currentServices[id] || servicesData['en'][id]

    useEffect(() => {
        if (service && service.variants && service.variants.length > 0) {
            setSelectedVariant(service.variants[0])
        }
        if (service && service.vendors && service.vendors.length > 0) {
            setSelectedVendor(service.vendors[0])
        }
    }, [id, language, service])

    // [NEW] Fetch blocked dates for the next 14 days
    useEffect(() => {
        const fetchAvailability = async () => {
            if (!id || !selectedVariant) return

            setLoadingAvailability(true)
            try {
                const today = new Date().toISOString().split('T')[0]
                const { data, error } = await supabase
                    .from('bookings')
                    .select('service_date')
                    .eq('service_id', id)
                    .eq('variant_id', selectedVariant.id)
                    .eq('vendor_id', selectedVendor.id)
                    .in('status', ['confirmed', 'pending'])
                    .gte('service_date', today)

                if (error) throw error
                if (data) setBookedDates(data.map(b => b.service_date))
            } catch (err) {
                console.error('Error fetching availability:', err)
            } finally {
                setLoadingAvailability(false)
            }
        }

        fetchAvailability()

        // [NEW] Real-time listener for calendar updates
        const channel = supabase
            .channel(`calendar_avail_${id}_${selectedVariant?.id}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookings',
                    filter: `service_id=eq.${id}`
                },
                (payload) => {
                    const isRelevant =
                        (payload.new?.variant_id === selectedVariant?.id && payload.new?.vendor_id === selectedVendor?.id) ||
                        (payload.old?.variant_id === selectedVariant?.id && payload.old?.vendor_id === selectedVendor?.id);
                    if (!isRelevant) return;

                    console.log('Real-time calendar update:', payload);

                    if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
                        const booking = payload.new;
                        if (['confirmed', 'pending'].includes(booking.status)) {
                            setBookedDates(prev => {
                                if (prev.includes(booking.service_date)) return prev;
                                return [...prev, booking.service_date];
                            });
                        } else {
                            // Status changed to cancelled, remove from dates
                            // This is slighty naive as it doesn't check if another booking exists for the same date 
                            // but in this app we prevent duplicates anyway.
                            setBookedDates(prev => prev.filter(d => d !== (payload.old?.service_date || booking.service_date)));
                        }
                    } else if (payload.eventType === 'DELETE') {
                        setBookedDates(prev => prev.filter(d => d !== payload.old.service_date));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        }
    }, [id, selectedVariant, selectedVendor])

    if (!service) return null

    return (
        <PageTransition>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />

                <main className="flex-grow">
                    {/* Navigation Breadcrumb */}
                    <div className="bg-white border-b border-gray-200">
                        <div className="container mx-auto px-4 py-3">
                            <Link to="/services" className="flex items-center gap-2 text-gray-500 hover:text-agri-green transition-colors text-sm font-medium">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                {t('back_services')}
                            </Link>
                        </div>
                    </div>

                    {/* Hero Section */}
                    <div className="relative h-[350px] md:h-[450px]">
                        <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent flex items-end">
                            <div className="container mx-auto px-4 pb-12">
                                <div className="max-w-3xl text-white">
                                    <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{service.title}</h1>
                                    <p className="text-lg md:text-xl opacity-90 font-medium text-agri-green">
                                        {service.category}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container mx-auto px-4 py-12">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                            {/* Left Column: Details & Selection */}
                            <div className="lg:col-span-2 space-y-12">
                                <section>
                                    <h2 className="text-3xl font-bold text-gray-800 mb-6">{t('about_service')}</h2>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {service.description}
                                    </p>
                                </section>

                                {/* Variant Selection Section */}
                                {service.variants && service.variants.length > 0 && (
                                    <section>
                                        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-agri-green text-white text-sm flex items-center justify-center">1</span>
                                            Choose Your Option
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {service.variants.map((variant) => (
                                                <div
                                                    key={variant.id}
                                                    className={`flex flex-col h-full rounded-2xl border-2 transition-all overflow-hidden bg-white ${selectedVariant?.id === variant.id
                                                        ? 'border-agri-green ring-4 ring-agri-green/10'
                                                        : 'border-gray-100'
                                                        }`}
                                                >
                                                    <button
                                                        onClick={() => setSelectedVariant(variant)}
                                                        className="w-full text-left focus:outline-none group"
                                                    >
                                                        <div className="h-44 overflow-hidden relative">
                                                            <img src={variant.image} alt={variant.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                                            <div className={`absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedVariant?.id === variant.id ? 'bg-agri-green border-agri-green text-white' : 'bg-white/80 border-gray-300'
                                                                }`}>
                                                                {selectedVariant?.id === variant.id && (
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="p-6">
                                                            <h3 className="text-xl font-bold text-gray-800 mb-2">{variant.name}</h3>
                                                            <p className="text-agri-green font-bold text-lg mb-3">{variant.price}</p>
                                                            <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{variant.desc}</p>
                                                        </div>
                                                    </button>
                                                    <div className="p-6 pt-0 mt-auto">
                                                        <button
                                                            onClick={() => setSelectedVariant(variant)}
                                                            className={`w-full py-3 rounded-xl font-bold text-center block transition-all ${selectedVariant?.id === variant.id
                                                                ? 'bg-agri-green text-white shadow-lg shadow-agri-green/30'
                                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                                }`}
                                                        >
                                                            {selectedVariant?.id === variant.id ? 'Selected' : 'Select Option'}
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* Vendor Selection Section [NEW] */}
                                {service.vendors && service.vendors.length > 0 && (
                                    <section id="vendor-selection" className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm animate-fade-up" style={{ animationDelay: '0.2s' }}>
                                        <div className="flex items-center justify-between mb-8">
                                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                                <span className="w-8 h-8 rounded-full bg-agri-green text-white text-sm flex items-center justify-center">2</span>
                                                Choose Your Professional Vendor
                                            </h2>
                                            <div className="flex gap-1 text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {service.vendors.map((vendor) => (
                                                <div
                                                    key={vendor.id}
                                                    className={`group relative flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-300 ${selectedVendor?.id === vendor.id
                                                        ? 'border-agri-green bg-agri-green/5 ring-4 ring-agri-green/10'
                                                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="relative w-24 h-24 mb-4">
                                                        <img
                                                            src={vendor.image}
                                                            alt={vendor.name}
                                                            className="w-full h-full object-cover rounded-full border-4 border-white shadow-md transition-transform group-hover:scale-105"
                                                        />
                                                        {selectedVendor?.id === vendor.id && (
                                                            <div className="absolute -bottom-1 -right-1 bg-agri-green text-white p-1 rounded-full shadow-lg">
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <h3 className="font-bold text-gray-800 text-lg mb-1">{vendor.name}</h3>
                                                    <p className="text-agri-green text-sm font-bold mb-2">{vendor.experience} Exp</p>
                                                    <div className="flex items-center gap-1 mb-3">
                                                        <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md">⭐ {vendor.rating}</span>
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold text-center">{vendor.specialty}</p>

                                                    <button
                                                        onClick={() => setSelectedVendor(vendor)}
                                                        className={`mt-6 w-full py-2 rounded-xl font-bold text-sm transition-all ${selectedVendor?.id === vendor.id
                                                            ? 'bg-agri-green text-white'
                                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                            }`}
                                                    >
                                                        {selectedVendor?.id === vendor.id ? 'Selected' : 'Select Vendor'}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* [NEW] Availability Preview Section */}
                                <section className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 animate-fade-up">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                                        <div>
                                            <h2 className="text-3xl font-black text-slate-800 mb-2 tracking-tight flex items-center gap-3">
                                                <span className="p-2 bg-agri-green/10 text-agri-green rounded-xl">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                </span>
                                                Availability Schedule
                                            </h2>
                                            <p className="text-slate-500 font-medium">Specific availability for <b>{selectedVendor?.name}</b></p>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
                                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Free</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-4 py-2 bg-rose-50 rounded-xl border border-rose-100">
                                                <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                                                <span className="text-[10px] font-black text-rose-700 uppercase tracking-widest">Booked</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
                                        {[...Array(14)].map((_, i) => {
                                            const date = new Date()
                                            date.setDate(date.getDate() + i)
                                            const dateStr = date.toISOString().split('T')[0]
                                            const isBooked = bookedDates.includes(dateStr)
                                            const isToday = i === 0

                                            return (
                                                <div
                                                    key={i}
                                                    className={`group relative p-4 rounded-3xl border transition-all duration-500 ${isBooked
                                                        ? 'bg-slate-50 border-slate-100 opacity-60'
                                                        : 'bg-white border-slate-100 hover:border-agri-green hover:shadow-2xl hover:shadow-agri-green/10 hover:-translate-y-1'
                                                        }`}
                                                >
                                                    {isToday && <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-agri-green text-white text-[8px] font-black uppercase rounded-full shadow-lg">Today</span>}
                                                    <div className="text-center">
                                                        <p className={`text-[10px] uppercase font-black mb-1 transition-colors ${isBooked ? 'text-slate-400' : 'text-slate-400 group-hover:text-agri-green'}`}>
                                                            {date.toLocaleDateString(language, { weekday: 'short' })}
                                                        </p>
                                                        <p className={`text-2xl font-black mb-1 transition-colors ${isBooked ? 'text-slate-300' : 'text-slate-800'}`}>
                                                            {date.getDate()}
                                                        </p>
                                                        <p className={`text-[9px] font-black tracking-tighter uppercase transition-colors ${isBooked ? 'text-rose-500' : 'text-emerald-500'}`}>
                                                            {isBooked ? 'Unavailable' : 'Available'}
                                                        </p>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <div className="mt-10 p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        </div>
                                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                            This calendar reflects real-time availability across all customers. Bookings are processed on a first-come, first-served basis. If a date is "Unavailable", please select an alternative or contact support.
                                        </p>
                                    </div>
                                </section>

                                {/* Dynamic Features Section */}
                                {selectedVariant && (
                                    <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-agri-green text-white text-sm flex items-center justify-center">3</span>
                                            {selectedVariant.name} Features
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {selectedVariant.features.map((feature, index) => (
                                                <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-agri-green/5 transition-colors">
                                                    <div className="w-6 h-6 bg-agri-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-4 h-4 text-agri-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-gray-700 font-medium">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>

                            {/* Right Column: Pricing & Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-24 border border-gray-100 overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-agri-green/5 rounded-bl-full -mr-16 -mt-16"></div>

                                    <div className="relative mb-8">
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">{t('pricing')}</p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-4xl font-black text-agri-green">
                                                {selectedVariant ? selectedVariant.price.split('/')[0] : service.variants[0].price.split('/')[0]}
                                            </span>
                                            <span className="text-gray-500 font-medium font-serif italic">
                                                {selectedVariant ? `/${selectedVariant.price.split('/')[1] || ''}` : `/${service.variants[0].price.split('/')[1] || ''}`}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="relative space-y-6">
                                        <div className="p-5 bg-agri-green/5 rounded-2xl border border-agri-green/10">
                                            <p className="text-xs text-gray-500 uppercase font-bold tracking-tight mb-2">Current Selection</p>
                                            <p className="font-bold text-gray-800 text-lg leading-tight mb-1">{selectedVariant?.name || 'Any Option'}</p>
                                            <p className="text-sm text-gray-500">{service.title}</p>
                                        </div>

                                        <div className="space-y-4">
                                            <Link
                                                to={`/booking/${id}/${selectedVariant?.id || service.variants[0].id}/${selectedVendor?.id || service.vendors[0].id}`}
                                                className="w-full py-5 bg-agri-green text-white font-bold rounded-2xl shadow-lg shadow-agri-green/40 hover:bg-agri-dark-green hover:-translate-y-1 block text-center transition-all duration-300"
                                            >
                                                {t('book_now')}
                                            </Link>

                                            <p className="text-center text-xs text-gray-400 px-4">
                                                By proceeding, you agree to our terms of service and field preparation guidelines.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-gray-100">
                                        <div className="flex items-center gap-4 text-gray-600">
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">24/7 Support</p>
                                                <p className="text-xs text-gray-400">+91 98765 43210</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </PageTransition>
    )
}

export default ServiceDetailsPage
