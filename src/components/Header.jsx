import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { t, language, changeLanguage } = useLanguage()
  const { user, signOut } = useAuth()
  const [isLangOpen, setIsLangOpen] = useState(false)
  const navigate = useNavigate()

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={user ? "/home" : "/"} onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-agri-green text-2xl"
            >
              <img src="/logo.png" alt="Agri Dhara Logo" className="w-10 h-10 object-contain" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-agri-green font-bold text-xl leading-tight uppercase">AGRI</span>
              <span className="text-agri-green font-bold text-xl leading-tight uppercase">DHARA</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link to="/home" onClick={() => window.scrollTo(0, 0)} className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
              {t('home')}
            </Link>
            <Link to="/services" onClick={() => window.scrollTo(0, 0)} className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
              {t('services')}
            </Link>
            <Link to="/about" onClick={() => window.scrollTo(0, 0)} className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
              {t('about')}
            </Link>
            <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
              {t('contact')}
            </Link>
            <Link to="/my-bookings" onClick={() => window.scrollTo(0, 0)} className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
              {t('my_bookings_nav')}
            </Link>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-agri-dark-green hover:bg-agri-green hover:text-white transition-all font-medium text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18" />
                </svg>
                {languages.find(l => l.code === language)?.name}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl rounded-xl py-2 z-[60] border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code)
                        setIsLangOpen(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${language === lang.code ? 'bg-agri-green text-white font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
              {user ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-agri-green/10 flex items-center justify-center text-agri-green group-hover:bg-agri-green group-hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-agri-green transition-colors">
                      {user.user_metadata?.name || user.email?.split('@')[0]}
                    </span>
                  </Link>
                  <button
                    onClick={async () => {
                      await signOut()
                      navigate('/')
                      window.scrollTo(0, 0)
                    }}
                    className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                  >
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-agri-dark-green hover:text-agri-green transition-colors font-medium">
                    {t('login')}
                  </Link>
                  <Link to="/signup">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-agri-green text-white rounded-md hover:bg-agri-dark-green transition-colors font-medium"
                    >
                      {t('signup')}
                    </motion.div>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header