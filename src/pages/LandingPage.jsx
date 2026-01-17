import LandingHeader from '../components/LandingHeader'
import LandingHero from '../components/LandingHero'
import SplashScreen from '../components/SplashScreen'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { motion, AnimatePresence } from 'framer-motion'

const LandingPage = () => {
    const { t } = useLanguage()
    const { user, loading } = useAuth()
    const navigate = useNavigate()
    const [showSplash, setShowSplash] = useState(true)

    useEffect(() => {
        if (!loading && user) {
            navigate('/home')
        }
    }, [user, loading, navigate])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
    }

    return (
        <AnimatePresence>
            {showSplash ? (
                <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
            ) : (
                <PageTransition key="landing">
                    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
                        <LandingHeader />
                        <LandingHero useVideo={true} />

                        {/* Application Content (Simplified About Us) */}
                        <main className="flex-grow">
                            {/* Hero / Intro Section Text */}
                            <motion.section
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={itemVariants}
                                className="py-16 px-4 bg-white text-center"
                            >
                                <div className="container mx-auto max-w-4xl">
                                    <span className="inline-block py-1 px-3 rounded-full bg-agri-green/10 text-agri-green text-sm font-semibold mb-6 tracking-wide uppercase">
                                        {t('about_platform_badge')}
                                    </span>
                                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
                                        {t('about_hero_title')} <span className="text-agri-green">{t('about_hero_title_highlight')}</span>
                                    </h2>
                                    <p className="text-lg text-gray-600 leading-relaxed mx-auto">
                                        {t('about_hero_desc')}
                                    </p>
                                </div>
                            </motion.section>

                            {/* Key Features */}
                            <section className="py-20 px-4 bg-gray-50 overflow-hidden">
                                <div className="container mx-auto max-w-6xl">
                                    <motion.div
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, margin: "-100px" }}
                                        variants={itemVariants}
                                        className="text-center mb-16"
                                    >
                                        <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('why_choose_app_title')}</h2>
                                        <p className="text-gray-600 max-w-2xl mx-auto">
                                            {t('why_choose_app_desc')}
                                        </p>
                                    </motion.div>

                                    <motion.div
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, margin: "-100px" }}
                                        variants={containerVariants}
                                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                                    >
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-agri-green"
                                        >
                                            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6 text-agri-dark-green">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800 mb-3">{t('feature_booking_title')}</h3>
                                            <p className="text-gray-600">{t('feature_booking_desc')}</p>
                                        </motion.div>

                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-yellow-500"
                                        >
                                            <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-700">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 5.523-4.477 10-10 10S1 17.523 1 12 5.477 2 12 2s10 4.477 10 10z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800 mb-3">{t('feature_verified_title')}</h3>
                                            <p className="text-gray-600">{t('feature_verified_desc')}</p>
                                        </motion.div>

                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500"
                                        >
                                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-700">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800 mb-3">{t('feature_pricing_title')}</h3>
                                            <p className="text-gray-600">{t('feature_pricing_desc')}</p>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            </section>
                        </main>

                        <Footer isLanding={true} />
                    </div>
                </PageTransition>
            )}
        </AnimatePresence>
    )
}

export default LandingPage
