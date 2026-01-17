import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { motion, AnimatePresence } from 'framer-motion'

const LandingHero = ({ useVideo }) => {
    const { t } = useLanguage()

    const videoSlides = [
        {
            type: 'video',
            src: '/Crop_Drone_Spraying_Video_Generated.mp4',
            title: t('landing_slide_1_title'),
            description: t('landing_slide_1_desc'),
        },
        {
            type: 'video',
            src: '/Power_Tiller_Farming_Video_Generated.mp4',
            title: t('landing_slide_2_title'),
            description: t('landing_slide_2_desc'),
        },
        {
            type: 'video',
            src: '/Compact Rice Processing.mp4',
            title: t('landing_slide_3_title'),
            description: t('landing_slide_3_desc'),
        },
        {
            type: 'video',
            src: '/All-in-One Harvesting.mp4',
            title: t('landing_slide_4_title'),
            description: t('landing_slide_4_desc'),
        },
        {
            type: 'video',
            src: '/Flexible Tractor Rentals.mp4',
            title: 'Flexible Tractor Rentals',
            description: t('landing_slide_5_desc'),
        },
    ]

    const imageSlides = [
        {
            type: 'image',
            src: '/Drone spraying Service.jpeg',
            title: t('landing_slide_1_title'),
            description: t('landing_slide_1_desc'),
        },
        {
            type: 'image',
            src: '/Power Tillers & Rotavators.jpeg',
            title: t('landing_slide_2_title'),
            description: t('landing_slide_2_desc'),
        },
        {
            type: 'image',
            src: '/Mini rice mill.jpeg',
            title: t('landing_slide_3_title'),
            description: t('landing_slide_3_desc'),
        },
        {
            type: 'image',
            src: '/Combine harvester service.jpeg',
            title: t('landing_slide_4_title'),
            description: t('landing_slide_4_desc'),
        },
        {
            type: 'image',
            src: '/Tractor Rental service.jpeg',
            title: 'Flexible Tractor Rentals',
            description: t('landing_slide_5_desc'),
        },
    ]

    const slides = useVideo ? videoSlides : imageSlides

    const [currentSlide, setCurrentSlide] = useState(0)
    const totalSlides = slides.length

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1))
    }

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))
    }

    const goToSlide = (index) => {
        setCurrentSlide(index)
    }

    return (
        <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden bg-black">
            {/* Slides */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    {slides[currentSlide].type === 'video' ? (
                        <video
                            className="w-full h-full object-cover"
                            autoPlay
                            loop
                            muted
                            playsInline
                        >
                            <source src={encodeURI(slides[currentSlide].src)} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url('${encodeURI(slides[currentSlide].src)}')` }}
                        />
                    )}
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/40"></div>
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-4xl"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-white"
                        >
                            {slides[currentSlide].title}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-lg md:text-2xl text-gray-100 max-w-2xl mx-auto"
                        >
                            {slides[currentSlide].description}
                        </motion.p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-30 rounded-full p-3 hover:bg-opacity-50"
                aria-label="Previous slide"
            >
                <svg
                    className="w-6 h-6 md:w-8 md:h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                    />
                </svg>
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-30 rounded-full p-3 hover:bg-opacity-50"
                aria-label="Next slide"
            >
                <svg
                    className="w-6 h-6 md:w-8 md:h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                    />
                </svg>
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`transition-all ${currentSlide === index
                            ? 'w-8 h-1.5 bg-white'
                            : 'w-6 h-1.5 bg-white bg-opacity-50 hover:bg-opacity-75'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default LandingHero
