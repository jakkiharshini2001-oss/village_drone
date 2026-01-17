import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import LandingPage from './pages/LandingPage'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailsPage from './pages/ServiceDetailsPage'
import AboutUs from './pages/AboutUs'
import BookingPage from './pages/BookingPage'
import MyBookings from './pages/MyBookings'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import ScrollToTop from './components/ScrollToTop'

import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailsPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/booking/:serviceId/:variantId/:vendorId" element={<BookingPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <AppRoutes />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App

