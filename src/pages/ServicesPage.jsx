import Header from '../components/Header'
import Footer from '../components/Footer'
import Services from '../components/Services'
import { useLanguage } from '../context/LanguageContext'
import PageTransition from '../components/PageTransition'
import sustainableImg from '../assets/sustainable.png'
import organicImg from '../assets/organic.png'
import whyChooseUsImg from '../assets/why_choose_us.png'

const ServicesPage = () => {
    const { t } = useLanguage()

    return (
        <PageTransition>
            <div className="min-h-screen font-sans">
                <Header />

                {/* Hero Banner */}
                <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1600&q=80"
                        alt="Agriculture banner"
                        className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
                    />
                    <div className="relative text-center text-white z-10 px-4">
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">{t('services')}</h1>
                        <div className="flex flex-col items-center gap-2">
                            <p className="text-sm font-medium tracking-wide">
                                {t('home')} / <span className="opacity-80">{t('services')}</span>
                            </p>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <Services />

                {/* Why Choose Us Section */}

                <section className="flex flex-col lg:flex-row bg-[#004d00]"> {/* Darker Green */}
                    <div className="lg:w-1/2">
                        <img
                            src={whyChooseUsImg}
                            alt="Agriculture Work"
                            className="w-full h-full object-cover min-h-[500px]"
                        />
                    </div>
                    <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center text-white">
                        <p className="uppercase tracking-widest text-sm font-bold mb-6 text-agri-green">{t('choose_us')}</p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            {t('experience_years')}
                        </h2>

                        <div className="space-y-8 text-white/90">
                            <div className="flex items-start gap-6 group">
                                <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden p-3 transform group-hover:scale-110 transition-transform duration-300">
                                    <img src={sustainableImg} alt="Sustainable" className="w-full h-full object-contain" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">{t('plants_rain')}</h4>
                                    <p className="text-white/60 text-base leading-relaxed">Sustainable practices that ensure your crop gets nature's best with minimal waste.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6 group">
                                <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden p-3 transform group-hover:scale-110 transition-transform duration-300">
                                    <img src={organicImg} alt="Organic" className="w-full h-full object-contain" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">{t('love_organic')}</h4>
                                    <p className="text-white/60 text-base leading-relaxed">Certified organic methodologies to keep your soil healthy and produce toxin-free.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </PageTransition>
    )
}

export default ServicesPage