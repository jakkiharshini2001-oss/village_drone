import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const Hero = () => {
  const { t } = useLanguage()

  const slides = [
    {
      type: 'video',
      src: '/Crop_Drone_Spraying_Video_Generated.mp4',
      title: t('landing_slide_1_title') || 'Precision Drone Spraying',
      description: t('landing_slide_1_desc') || 'Efficient, targeted aerial application designed to maximize coverage while reducing chemical waste and labor costs.',
    },
    {
      type: 'video',
      src: '/Power_Tiller_Farming_Video_Generated.mp4',
      title: t('landing_slide_2_title') || 'High-Performance Power Tillers',
      description: t('landing_slide_2_desc') || 'Effortlessly prep your soil with our rugged power tillers. Built for durability and ease of use, they turn even the toughest ground into a perfect seedbed in minutes.',
    },
    {
      type: 'video',
      src: '/Compact Rice Processing.mp4',
      title: t('landing_slide_3_title') || 'Compact Rice Processing',
      description: t('landing_slide_3_desc') || 'Process your harvest on-site with our high-efficiency mini rice mills. Designed for space-saving and high recovery rates, they deliver polished, market-ready rice with minimal grain breakage.',
    },
    {
      type: 'video',
      src: '/All-in-One Harvesting.mp4',
      title: t('landing_slide_4_title') || 'All-in-One Harvesting',
      description: t('landing_slide_4_desc') || 'Cut, thresh, and clean in a single pass. Our combined harvesters maximize grain collection and reduce field losses, ensuring a faster turnaround and higher profits for every acre.',
    },
    {
      type: 'video',
      src: '/Flexible Tractor Rentals.mp4',
      title: t('landing_slide_5_title') || 'Flexible Tractor Rentals',
      description: t('landing_slide_5_desc') || 'Get the power you need without the upfront cost. We offer a fleet of modern, well-maintained tractors for rent, tailored to fit your project timeline and soil requirements.',
    },
  ]

  const [currentSlide, setCurrentSlide] = useState(1)
  const totalSlides = slides.length

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides ? 1 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 1 ? totalSlides : prev - 1))
  }

  const goToSlide = (index) => {
    setCurrentSlide(index + 1)
  }

  return (
    <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index + 1 ? 'opacity-100' : 'opacity-0'
            }`}
        >
          {slide.type === 'video' ? (
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={slide.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.src}')` }}
            />
          )}
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="text-white max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6 transition-all duration-500 tracking-tight">
            {slides[currentSlide - 1].title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto transition-all duration-500 font-medium">
            {slides[currentSlide - 1].description}
          </p>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-30 rounded-full p-3 hover:bg-opacity-50"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-30 rounded-full p-3 hover:bg-opacity-50"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${currentSlide === index + 1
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

export default Hero
