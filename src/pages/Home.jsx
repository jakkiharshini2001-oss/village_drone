import Header from '../components/Header'
import LandingHero from '../components/LandingHero'
import Services from '../components/Services'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import PageTransition from '../components/PageTransition'

const Home = () => {
  const { t } = useLanguage()

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <LandingHero />
        <main className="flex-grow">
          {/* Services Section */}
          <section className="py-10">
            <Services limit={2} />
          </section>

          {/* About Us Intro Section */}
          <section className="py-24 px-4 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto max-w-6xl relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative group animate-fade-up">
                  <div className="absolute -inset-4 bg-agri-green rounded-[3rem] rotate-2 opacity-10 group-hover:rotate-4 transition-transform duration-700"></div>
                  <img
                    src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800&h=600"
                    alt="Modern Farming"
                    className="relative rounded-[2.5rem] shadow-2xl w-full h-[400px] object-cover border-8 border-white group-hover:scale-[1.01] transition-transform duration-700"
                  />
                </div>
                <div className="space-y-8 animate-fade-up [animation-delay:200ms]">
                  <div className="space-y-4">
                    <span className="text-agri-green text-sm font-bold uppercase tracking-widest">
                      {t('about_platform_badge')}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight leading-tight">
                      {t('about_hero_title')} <span className="text-agri-green">{t('about_hero_title_highlight')}</span>
                    </h2>
                    <p className="text-slate-500 leading-relaxed text-lg font-medium">
                      {t('about_hero_desc')}
                    </p>
                  </div>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-agri-green text-white rounded-2xl font-bold hover:bg-agri-dark-green transition-all shadow-lg hover:shadow-agri-green/30 active:scale-95 group"
                  >
                    {t('about_more')}
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Us Intro Section */}
          <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-6xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8 animate-fade-up order-2 lg:order-1">
                  <div className="space-y-4">
                    <span className="text-agri-green text-sm font-bold uppercase tracking-widest">
                      {t('get_in_touch') || 'Get In Touch'}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight leading-tight">
                      Let's Build the <span className="text-agri-green">Future of Farming</span> Together.
                    </h2>
                    <p className="text-slate-500 leading-relaxed text-lg font-medium">
                      Have questions about our smart agriculture solutions? Our experts are ready to assist you in modernizing your operations.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-agri-green transition-all shadow-lg hover:shadow-slate-200 active:scale-95 group"
                  >
                    {t('contact_us_btn')}
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
                <div className="relative group animate-fade-up [animation-delay:200ms] order-1 lg:order-2">
                  <div className="absolute -inset-4 bg-agri-green rounded-[3rem] -rotate-2 opacity-10 group-hover:-rotate-4 transition-transform duration-700"></div>
                  <img
                    src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800&h=600"
                    alt="Expert Consultation"
                    className="relative rounded-[2.5rem] shadow-2xl w-full h-[400px] object-cover border-8 border-white group-hover:scale-[1.01] transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  )
}

export default Home

