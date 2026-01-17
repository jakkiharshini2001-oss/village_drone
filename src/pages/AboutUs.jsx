import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import Header from '../components/Header';
import Footer from '../components/Footer';

import smartFarmingImg from '../assets/smart-farming.jpg'

const AboutUs = () => {
    const [showAllOperators, setShowAllOperators] = useState(false);
    const { t } = useLanguage();

    const initialOperators = [
        { id: 1, name: 'Ramesh Gupta', service: 'Drone Spraying', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=200&h=200', location: 'Punjab' },
        { id: 2, name: 'Suresh Kumar', service: 'Tractor Rental', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200', location: 'Haryana' },
        { id: 3, name: 'Anita Devi', service: 'Combine Harvester', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200', location: 'Uttar Pradesh' },
        { id: 4, name: 'Mahesh Singh', service: 'Mini Rice Mill', image: 'https://images.unsplash.com/photo-1581338834647-b0fb40704e21?auto=format&fit=crop&q=80&w=200&h=200', location: 'Bihar' },
    ];

    const moreOperators = [
        { id: 5, name: 'Vikram Patel', service: 'Power Tiller', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=200&h=200', location: 'Gujarat' },
        { id: 6, name: 'Rajesh Reddy', service: 'Drone Spraying', image: 'https://images.unsplash.com/photo-1628890915874-8fa32f38867c?auto=format&fit=crop&q=80&w=200&h=200', location: 'Telangana' },
        { id: 7, name: 'Sunita Sharma', service: 'Soil Testing', image: 'https://images.unsplash.com/photo-1551867633-12abbac90485?auto=format&fit=crop&q=80&w=200&h=200', location: 'Madhya Pradesh' },
        { id: 8, name: 'Karan Singh', service: 'Harvesting', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200', location: 'Rajasthan' },
    ];

    const displayedOperators = showAllOperators ? [...initialOperators, ...moreOperators] : initialOperators;

    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
                <Header />

                <main className="flex-grow">
                    {/* Hero / Intro Section */}
                    <section className="relative py-32 px-4 overflow-hidden">
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0 z-0 scale-105 animate-zoom-in">
                            <img
                                src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=1920&h=1080"
                                alt="Agriculture Field"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-50"></div>
                        </div>

                        <div className="container mx-auto max-w-5xl text-center relative z-10 pt-10 animate-fade-up">
                            <span className="inline-block py-2 px-5 rounded-full bg-agri-green/20 text-agri-green text-xs font-black mb-8 tracking-[0.2em] uppercase border border-agri-green/30 backdrop-blur-md">
                                {t('about_platform_badge')}
                            </span>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tighter drop-shadow-2xl">
                                {t('about_hero_title')} <span className="text-agri-green drop-shadow-none">{t('about_hero_title_highlight')}</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-100/90 leading-relaxed max-w-3xl mx-auto mb-12 drop-shadow-md font-medium tracking-tight">
                                {t('about_hero_desc')}
                            </p>
                        </div>
                    </section>

                    {/* Our Mission & Vision */}
                    <section className="py-24 px-4 bg-slate-50 relative overflow-hidden">
                        <div className="container mx-auto max-w-6xl relative z-10">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                <div className="space-y-10 animate-fade-up">
                                    <div className="space-y-4">
                                        <h2 className="text-4xl font-black text-slate-800 tracking-tight">{t('about_mission')}</h2>
                                        <p className="text-slate-500 leading-relaxed text-lg font-medium">
                                            {t('about_mission_text')}
                                        </p>
                                    </div>
                                    <div className="h-1.5 w-24 bg-agri-green rounded-full shadow-lg shadow-agri-green/20"></div>
                                    <div className="space-y-4">
                                        <h2 className="text-4xl font-black text-slate-800 tracking-tight">{t('about_vision')}</h2>
                                        <p className="text-slate-500 leading-relaxed text-lg font-medium">
                                            {t('about_vision_text')}
                                        </p>
                                    </div>
                                </div>
                                <div className="relative group animate-fade-up [animation-delay:200ms]">
                                    <div className="absolute -inset-4 bg-agri-green rounded-[3rem] rotate-3 opacity-10 group-hover:rotate-6 transition-transform duration-700"></div>
                                    <div className="absolute -inset-4 bg-amber-400 rounded-[3rem] -rotate-3 opacity-10 group-hover:-rotate-6 transition-transform duration-700 delay-100"></div>
                                    <img
                                        src={smartFarmingImg}
                                        alt="Smart Farming"
                                        className="relative rounded-[2.5rem] shadow-2xl w-full h-auto max-h-[35rem] object-contain border-8 border-white group-hover:scale-[1.01] transition-transform duration-700"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* How It Works / Key Features */}
                    <section className="py-32 px-4 bg-white">
                        <div className="container mx-auto max-w-6xl">
                            <div className="text-center mb-24 animate-fade-up">
                                <h2 className="text-5xl font-black text-slate-800 mb-6 tracking-tight">{t('why_choose_app_title')}</h2>
                                <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">
                                    {t('why_choose_app_desc')}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                {[
                                    { title: t('feature_booking_title'), desc: t('feature_booking_desc'), icon: 'booking', color: 'bg-emerald-50 text-emerald-600' },
                                    { title: t('feature_verified_title'), desc: t('feature_verified_desc'), icon: 'verified', color: 'bg-amber-50 text-amber-600' },
                                    { title: t('feature_pricing_title'), desc: t('feature_pricing_desc'), icon: 'pricing', color: 'bg-blue-50 text-blue-600' }
                                ].map((feature, i) => (
                                    <div key={i} className={`p-10 rounded-[2.5rem] border border-slate-100 hover:border-agri-green hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group animate-fade-up`} style={{ animationDelay: `${i * 150}ms` }}>
                                        <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner`}>
                                            {feature.icon === 'booking' && (
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>
                                            )}
                                            {feature.icon === 'verified' && (
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12.75L11.25 15 15 9.75M21 12c0 5.523-4.477 10-10 10S1 17.523 1 12 5.477 2 12 2s10 4.477 10 10z" /></svg>
                                            )}
                                            {feature.icon === 'pricing' && (
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">{feature.title}</h3>
                                        <p className="text-slate-500 font-medium leading-relaxed">
                                            {feature.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Operators Section */}
                    <section className="py-20 px-4 bg-white relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
                        <div className="absolute top-0 left-0 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

                        <div className="container mx-auto max-w-6xl relative z-10">
                            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                                <div>
                                    <h2 className="text-3xl font-bold text-gray-800">{t('operators_title')}</h2>
                                    <p className="text-gray-500 mt-2">{t('operators_subtitle')}</p>
                                </div>
                                <button
                                    onClick={() => setShowAllOperators(!showAllOperators)}
                                    className="hidden md:block px-6 py-2 border border-agri-green text-agri-green rounded-full hover:bg-agri-green hover:text-white transition-all duration-300"
                                >
                                    {showAllOperators ? t('view_less') : t('view_all_operators')}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {displayedOperators.map((operator) => (
                                    <div key={operator.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={operator.image}
                                                alt={operator.name}
                                                className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                                            <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-agri-dark-green rounded-md shadow-sm">
                                                {operator.service}
                                            </span>
                                        </div>
                                        <div className="p-5">
                                            <h3 className="font-bold text-lg text-gray-800 mb-1">{operator.name}</h3>
                                            <div className="flex items-center text-gray-500 text-sm">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-agri-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                {operator.location}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 text-center md:hidden">
                                <button
                                    onClick={() => setShowAllOperators(!showAllOperators)}
                                    className="px-6 py-2 border border-agri-green text-agri-green rounded-full hover:bg-agri-green hover:text-white transition-colors"
                                >
                                    {showAllOperators ? t('view_less') : t('view_all_operators')}
                                </button>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </PageTransition>
    );
};

export default AboutUs;
