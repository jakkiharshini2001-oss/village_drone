
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import PageTransition from '../components/PageTransition'
import { motion } from 'framer-motion'

const Contact = () => {
    const { t } = useLanguage()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission logic here
        console.log('Form submitted:', formData)
        alert('Thank you for contacting Agri Dhara! We will get back to you soon.')
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const contactInfo = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            ),
            title: "Visit Our Farm Support Center",
            details: ["123 Agri Technology Park", "Silicon Valley Drive, Hyderabad"],
            color: "bg-emerald-100 text-emerald-600"
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            ),
            title: "Mail Us",
            details: ["support@agridhara.com", "partner@agridhara.com"],
            color: "bg-blue-100 text-blue-600"
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            ),
            title: "Call Us Anytime",
            details: ["1800-AGRI-DHARA", "+91 40-23456789"],
            color: "bg-amber-100 text-amber-600"
        }
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100
            }
        }
    }

    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50">
                <Header />

                <main className="flex-grow">
                    {/* Hero Section */}
                    <section className="relative min-h-[45vh] pt-20 pb-28 flex items-center justify-center overflow-hidden bg-slate-900">
                        <div className="absolute inset-0 z-0">
                            <img
                                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1740&auto=format&fit=crop"
                                alt="Contact Background"
                                className="w-full h-full object-cover opacity-30"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                        </div>

                        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                            <motion.span
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-block py-1 px-3 rounded-full bg-agri-green/20 text-agri-green text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-agri-green/30"
                            >
                                Get in Touch
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight"
                            >
                                We're Here to <span className="text-transparent bg-clip-text bg-gradient-to-r from-agri-green to-emerald-400">Help You Grow</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-lg text-slate-300 max-w-xl mx-auto font-medium leading-relaxed"
                            >
                                Whether you have questions about our drone technology, services, or just want to say hello, we'd love to hear from you.
                            </motion.p>
                        </div>
                    </section>

                    {/* Contact Cards */}
                    <section className="-mt-16 relative z-20 px-4">
                        <div className="container mx-auto">
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            >
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ y: -5 }}
                                        className="bg-white p-5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center group transition-colors hover:border-agri-green/50"
                                    >
                                        <div className={`w-10 h-10 ${info.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                            <div className="scale-75">
                                                {info.icon}
                                            </div>
                                        </div>
                                        <h3 className="text-base font-bold mb-1 tracking-tight">{info.title}</h3>
                                        {info.details.map((detail, idx) => (
                                            <p key={idx} className="text-slate-500 font-bold text-[11px] leading-tight">{detail}</p>
                                        ))}
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </section>

                    {/* Main Content Area */}
                    <section className="py-24">
                        <div className="container mx-auto px-4">
                            <div className="flex flex-col lg:flex-row gap-16 items-start">

                                {/* Form Section */}
                                <motion.div
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="lg:w-3/5 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100"
                                >
                                    <div className="mb-8">
                                        <h2 className="text-2xl font-black text-slate-900 mb-2">Send us a Message</h2>
                                        <p className="text-slate-500 text-sm">Fill out the form below and we'll get back to you within 24 hours.</p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 ml-1">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-agri-green focus:border-transparent focus:bg-white outline-none transition-all font-medium text-sm"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 ml-1">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-agri-green focus:border-transparent focus:bg-white outline-none transition-all font-medium text-sm"
                                                    placeholder="+91 98765 43210"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 ml-1">Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-agri-green focus:border-transparent focus:bg-white outline-none transition-all font-medium text-sm"
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 ml-1">Subject</label>
                                                <input
                                                    type="text"
                                                    name="subject"
                                                    required
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-agri-green focus:border-transparent focus:bg-white outline-none transition-all font-medium text-sm"
                                                    placeholder="Service Inquiry"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 ml-1">Message</label>
                                            <textarea
                                                name="message"
                                                rows="4"
                                                required
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-agri-green focus:border-transparent focus:bg-white outline-none transition-all font-medium resize-none text-sm"
                                                placeholder="Tell us about your requirements..."
                                            ></textarea>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            type="submit"
                                            className="w-full md:w-auto bg-agri-green text-white py-4 px-10 rounded-2xl font-bold text-lg shadow-lg shadow-agri-green/30 hover:bg-agri-dark-green transition-colors flex items-center justify-center gap-2"
                                        >
                                            <span>Send Message</span>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                        </motion.button>
                                    </form>
                                </motion.div>

                                {/* Additional Content */}
                                <div className="lg:w-2/5 space-y-12">
                                    <motion.div
                                        initial={{ opacity: 0, x: 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 }}
                                        className="bg-slate-900 text-white p-8 rounded-[2rem] relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 p-6 opacity-10">
                                            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5 10 5 10-5-5-2.5-5 2.5z" /></svg>
                                        </div>
                                        <h3 className="text-xl font-bold mb-4">Why Partner With Us?</h3>
                                        <ul className="space-y-4">
                                            {[
                                                { title: "Cutting Edge Tech", desc: "Access to latest drone and farming technology." },
                                                { title: "Expert Support", desc: "24/7 dedicated support for all your needs." },
                                                { title: "Guaranteed Growth", desc: "Proven methods to increase your yield." }
                                            ].map((item, i) => (
                                                <li key={i} className="flex gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-agri-green/20 flex-shrink-0 flex items-center justify-center text-agri-green font-bold text-lg">
                                                        {i + 1}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-lg">{item.title}</h4>
                                                        <p className="text-slate-400 text-sm">{item.desc}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, x: 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 }}
                                        className="rounded-[2.5rem] overflow-hidden shadow-2xl h-80 relative group"
                                    >
                                        <img
                                            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1932&auto=format&fit=crop"
                                            alt="Farm Field"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                                            <div>
                                                <p className="text-agri-green font-bold tracking-wider text-sm mb-2 uppercase">Find Us</p>
                                                <h3 className="text-white text-2xl font-bold leading-tight">Visit our demo farms to see technology in action.</h3>
                                            </div>
                                        </div>
                                    </motion.div>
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

export default Contact
