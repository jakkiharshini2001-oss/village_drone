import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const Services = ({ limit }) => {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const navigate = useNavigate()
  const { t, language } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const localizedServices = {
    en: [
      { id: 'drone-spraying', number: '01', title: 'Drone Spraying Service', description: 'Precision pesticide and fertilizer application using advanced drone technology.', image: '/Drone spraying Service.jpeg' },
      { id: 'mini-rice-mill', number: '02', title: 'Mini Rice Mill', description: 'Efficient local rice processing and milling services for small-scale farmers.', image: '/Mini rice mill.jpeg' },
      { id: 'power-tillers', number: '03', title: 'Power Tillers & Rotavators', description: 'High-performance soil preparation equipment available for your land.', image: '/Power Tillers & Rotavators.jpeg' },
      { id: 'combine-harvester', number: '04', title: 'Combine Harvester Service', description: 'Automated harvesting solutions to save time and reduce grain loss.', image: '/Combine harvester service.jpeg' },
      { id: 'tractor-rental', number: '05', title: 'Tractor Rental Services', description: 'Versatile tractor fleet available for all your heavy-duty agricultural needs.', image: '/Tractor Rental service.jpeg' },
      { id: 'fresh-vegetables', number: '06', title: 'Fresh Vegetables', description: 'Quality seed selection and planting for the best crop yield potential.', image: '/fresh_vegetables.png' },
      { id: 'irrigation-systems', number: '07', title: 'Irrigation Systems', description: 'Customized irrigation solutions to ensure your plants get the water they need.', image: '/irrigation_system.png' },
      { id: 'soil-analysis', number: '08', title: 'Soil Analysis', description: 'Comprehensive soil testing to optimize your fertilization and planting strategy.', image: '/soil_analysis.png' },
    ],
    hi: [
      { id: 'drone-spraying', number: '01', title: 'ड्रोन छिड़काव सेवा', description: 'उन्नत ड्रोन तकनीक का उपयोग करके सटीक कीटनाशक और उर्वरक अनुप्रयोग।', image: '/Drone spraying Service.jpeg' },
      { id: 'mini-rice-mill', number: '02', title: 'मिनी राइस मिल', description: 'छोटे किसानों के लिए कुशल स्थानीय चावल प्रसंस्करण और मिलिंग सेवाएं।', image: '/Mini rice mill.jpeg' },
      { id: 'power-tillers', number: '03', title: 'पावर टिलर और रोटावेटर', description: 'आपकी भूमि के लिए उपलब्ध उच्च प्रदर्शन वाली मिट्टी तैयार करने के उपकरण।', image: '/Power Tillers & Rotavators.jpeg' },
      { id: 'combine-harvester', number: '04', title: 'कंबाइन हार्वेस्टर सेवा', description: 'समय बचाने और अनाज के नुकसान को कम करने के लिए स्वचालित कटाई समाधान।', image: '/Combine harvester service.jpeg' },
      { id: 'tractor-rental', number: '05', title: 'ट्रैक्टर रेंटल सेवाएं', description: 'आपकी सभी भारी कृषि जरूरतों के लिए उपलब्ध बहुमुखी ट्रैक्टर बेड़ा।', image: '/Tractor Rental service.jpeg' },
      { id: 'fresh-vegetables', number: '06', title: 'ताजी सब्जियां', description: 'सर्वोत्तम फसल उपज क्षमता के लिए गुणवत्तापूर्ण बीज चयन और रोपण।', image: '/fresh_vegetables.png' },
      { id: 'irrigation-systems', number: '07', title: 'सिंचाई प्रणाली', description: 'यह सुनिश्चित करने के लिए अनुकूलित सिंचाई समाधान कि आपके पौधों को उनकी आवश्यक पानी मिले।', image: '/irrigation_system.png' },
      { id: 'soil-analysis', number: '08', title: 'मिट्टी विश्लेषण', description: 'आपके निषेचन और रोपण रणनीति को अनुकूलित करने के लिए व्यापक मिट्टी परीक्षण।', image: '/soil_analysis.png' },
    ],
    te: [
      { id: 'drone-spraying', number: '01', title: 'డ్రోన్ స్ప్రేయింగ్ సేవ', description: 'అధునాతన డ్రోన్ సాంకేతికతను ఉపయోగించి ఖచ్చితమైన పురుగుమందులు మరియు ఎరువుల అప్లికేషన్.', image: '/Drone spraying Service.jpeg' },
      { id: 'mini-rice-mill', number: '02', title: 'మినీ రైస్ మిల్లు', description: 'చిన్న తరహా రైతుల కోసం సమర్థవంతమైన స్థానిక బియ్యం ప్రాసెసింగ్ మరియు మిల్లింగ్ సేవలు.', image: '/Mini rice mill.jpeg' },
      { id: 'power-tillers', number: '03', title: 'పవర్ టిల్లర్స్ & రోటవేటర్లు', description: 'మీ భూమి కోసం అధిక-పనితీరు గల నేల తయారీ పరికరాలు అందుబాటులో ఉన్నాయి.', image: '/Power Tillers & Rotavators.jpeg' },
      { id: 'combine-harvester', number: '04', title: 'కంబైన్ హార్వెస్టర్ సేవ', description: 'సమయాన్ని ఆదా చేయడానికి మరియు ధాన్యం నష్టాన్ని తగ్గించడానికి ఆటోమేటెడ్ హార్వెస్టింగ్ సొల్యూషన్స్.', image: '/Combine harvester service.jpeg' },
      { id: 'tractor-rental', number: '05', title: 'ట్రాక్టర్ అద్దె సేవలు', description: 'మీ భారీ వ్యవసాయ అవసరాలన్నింటికీ బహుముఖ ట్రాక్టర్ విమానాలు అందుబాటులో ఉన్నాయి.', image: '/Tractor Rental service.jpeg' },
      { id: 'fresh-vegetables', number: '06', title: 'తాజా కూరగాయలు', description: 'ఉత్తమ పంట దిగుబడి సామర్థ్యం కోసం నాణ్యమైన విత్తన ఎంపిక మరియు నాటడం.', image: '/fresh_vegetables.png' },
      { id: 'irrigation-systems', number: '07', title: 'నీటిపారుదల వ్యవస్థలు', description: 'మీ మొక్కలకు అవసరమైన నీరు అందేలా చూసేందుకు అనుకూలీకరించిన నీటిపారుదల పరిష్కారాలు.', image: '/irrigation_system.png' },
      { id: 'soil-analysis', number: '08', title: 'నేల విశ్లేషణ', description: 'మీ ఎరువులు మరియు నాటడం వ్యూహాన్ని ఆప్టిమైజ్ చేయడానికి సమగ్ర నేల పరీక్ష.', image: '/soil_analysis.png' },
    ]
  }

  const allServicesList = localizedServices[language] || localizedServices['en']
  const services = limit ? allServicesList.slice(0, limit) : allServicesList

  // Icons are static across languages
  const icons = {
    'drone-spraying': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <path d="M8 10h8v4H8z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="8" r="1.5" />
        <circle cx="14" cy="8" r="1.5" />
        <circle cx="10" cy="16" r="1.5" />
        <circle cx="14" cy="16" r="1.5" />
        <path d="M10 14v2M12 14v3M14 14v2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'mini-rice-mill': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 12h12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'power-tillers': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <rect x="6" y="10" width="10" height="6" rx="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="18" r="2.5" />
        <circle cx="16" cy="18" r="2.5" />
        <path d="M12 10V8M10 8h4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 13h2M17 13h2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'combine-harvester': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <rect x="4" y="10" width="14" height="8" rx="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="3" />
        <circle cx="15" cy="18" r="3" />
        <path d="M18 14l3-2v4l-3-2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 10V7h10v3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'tractor-rental': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <rect x="7" y="10" width="10" height="6" rx="1" />
        <circle cx="10" cy="18" r="3" />
        <circle cx="17" cy="18" r="3" />
        <path d="M12 10V6h4v4" />
        <path d="M5 14h2" />
      </svg>
    ),
    'fresh-vegetables': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <path d="M8 8h8a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2v-6a2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 8V6a2 2 0 012-2h0a2 2 0 012 2v2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="12" r="1" />
        <circle cx="14" cy="12" r="1" />
        <path d="M12 10v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'irrigation-systems': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16">
        <path d="M12 20v-5M8 15h8M10 12h4M12 9V4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    'soil-analysis': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-4-3.5-4-3.5-2 1.9-4 3.5-3 3.5-3 5.5a7 7 0 007 7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  }

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-4">
        {/* Section Label */}
        <div className="text-center mb-4">
          <span className="text-agri-green text-sm font-semibold uppercase tracking-wider">
            {t('services')}
          </span>
        </div>

        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
            {t('providing')}
          </h2>
        </div>

        {/* Services Grid */}
        <div className={`grid grid-cols-1 ${limit ? 'md:grid-cols-2 max-w-5xl' : 'md:grid-cols-2 lg:grid-cols-4'} gap-6 mx-auto`}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-white p-6 rounded-3xl transition-all duration-300 border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-agri-green/10 hover:-translate-y-1 overflow-hidden h-full flex flex-col animate-fade-up"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
            >
              {/* Service Image */}
              <div className="mb-6 overflow-hidden rounded-2xl h-52 w-full">
                <img
                  src={encodeURI(service.image)}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>



              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-agri-green transition-colors leading-tight">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium flex-grow">
                {service.description}
              </p>

              {/* Action Button - Only show if not limited */}
              {!limit && (
                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-start">
                  <button
                    onClick={() => navigate(`/services/${service.id}`)}
                    className="flex items-center gap-2 text-agri-green font-bold text-sm hover:text-agri-dark-green transition-colors group/btn"
                  >
                    {t('view_service')}
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View More Button - Only show when limited */}
        {limit && (
          <div className="mt-20 text-center">
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-4 bg-slate-900 text-white py-6 px-12 rounded-[2rem] hover:bg-agri-green transition-all shadow-2xl shadow-slate-200 font-black text-lg group"
            >
              {t('view_all_services_btn') || 'View More Services'}
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-12 h-12 bg-agri-green text-white rounded-md shadow-lg hover:bg-agri-dark-green transition-colors z-50 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </section>
  )
}

export default Services
