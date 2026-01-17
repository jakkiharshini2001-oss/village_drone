import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const Footer = ({ isLanding = false }) => {
    const { t } = useLanguage()

    const renderLink = (to, text) => {
        if (isLanding) {
            return <span className="text-slate-500 cursor-default inline-block">{text}</span>
        }
        return (
            <Link
                to={to}
                onClick={() => window.scrollTo(0, 0)}
                className="hover:text-agri-green transition-all hover:translate-x-2 inline-block"
            >
                {text}
            </Link>
        )
    }

    return (
        <footer className="bg-slate-950 border-t border-slate-900 text-slate-400">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 animate-fade-up">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        {isLanding ? (
                            <div className="flex items-center gap-3 group">
                                <div className="p-1 rounded-2xl bg-white shadow-xl shadow-agri-green/20 overflow-hidden">
                                    <img src="/logo.png" alt="Agri Dhara Logo" className="w-10 h-10 object-contain" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-black text-xl leading-none tracking-tight italic uppercase">AGRI</span>
                                    <span className="text-agri-green font-black text-xl leading-none tracking-tight italic uppercase">DHARA</span>
                                </div>
                            </div>
                        ) : (
                            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-3 active:scale-95 transition-transform group">
                                <div className="p-1 rounded-2xl bg-white shadow-xl shadow-agri-green/20 group-hover:rotate-6 transition-transform duration-500 overflow-hidden">
                                    <img src="/logo.png" alt="Agri Dhara Logo" className="w-10 h-10 object-contain" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-black text-xl leading-none tracking-tight italic uppercase">AGRI</span>
                                    <span className="text-agri-green font-black text-xl leading-none tracking-tight italic uppercase">DHARA</span>
                                </div>
                            </Link>
                        )}
                        <p className="text-slate-500 text-sm leading-relaxed max-w-xs font-medium">
                            Empowering farmers with state-of-the-art technology and sustainable practices for a greener future.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6">{t('home')}</h4>
                        <ul className="space-y-3 font-bold text-sm">
                            <li>{renderLink("/services", t('services'))}</li>
                            <li>{renderLink("/about", t('about'))}</li>
                            <li>{renderLink("/my-bookings", t('my_bookings') || 'My Bookings')}</li>
                            <li>{renderLink("/contact", t('contact'))}</li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6">{t('services')}</h4>
                        <ul className="space-y-3 font-bold text-sm">
                            <li className="hover:text-white transition-colors cursor-default">Drone Spraying</li>
                            <li className="hover:text-white transition-colors cursor-default">Rice Milling</li>
                            <li className="hover:text-white transition-colors cursor-default">Equipment Rental</li>
                            <li className="hover:text-white transition-colors cursor-default">Soil Analysis</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6">{t('contact')}</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li className="flex items-start gap-4 group">
                                <div className="p-2 rounded-lg bg-slate-900 text-agri-green group-hover:bg-agri-green group-hover:text-white transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <span className="group-hover:text-slate-200 transition-colors">123 Agriculture Way, Farming District</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-slate-900 text-agri-green group-hover:bg-agri-green group-hover:text-white transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <span className="group-hover:text-slate-200 transition-colors">+1 (234) 567-890</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-900 text-xs text-center text-slate-600 font-bold uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} Agri Dhara. Built for the future of farming.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer