export const servicesData = {
    en: {
        'drone-spraying': {
            title: 'Drone Spraying Service',
            category: 'Pesticide & fertilizer spraying',
            description: 'Precision pesticide and fertilizer application using advanced drone technology. Choose the equipment that best suits your field size and crop requirements.',
            image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v1', name: 'Rajesh Kumar', experience: '5+ Years', rating: 4.8, image: 'https://images.unsplash.com/photo-1540569014015-19a7ee504e3a?auto=format&fit=crop&w=400&q=80', specialty: 'Paddy & Maize' },
                { id: 'v2', name: 'Suresh Verma', experience: '3+ Years', rating: 4.5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', specialty: 'Cotton & Chillies' },
                { id: 'v3', name: 'Anil Agrawal', experience: '6+ Years', rating: 4.9, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', specialty: 'All Crops' }
            ],
            variants: [
                {
                    id: 'heavy-duty-drone',
                    name: 'Industrial Heavy-Duty Drone',
                    price: '800/acre',
                    desc: 'Capable of carrying 30L of payload, ideal for large plantations.',
                    features: ['30L Tank Capacity', 'Obstacle Avoidance Radar', 'High-accuracy GPS', 'Dual Atomizing Spraying'],
                    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 'precision-drone',
                    name: 'Precision Ag Drone',
                    price: '500/acre',
                    desc: 'Designed for small to medium fields with high precision nozzle control.',
                    features: ['10L Tank Capacity', 'Manual & Auto modes', 'Fast battery swap', 'Terrain following'],
                    image: 'https://images.unsplash.com/photo-1473960566675-2bad3318288e?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'tractor-rental': {
            title: 'Tractor Rental Services',
            category: 'Heavy-duty agricultural needs',
            description: 'Versatile tractor fleet available for all your heavy-duty agricultural needs. Select a power class based on your implements.',
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v4', name: 'Balwant Singh', experience: '10+ Years', rating: 4.7, image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80', specialty: 'Deep Plowing' },
                { id: 'v5', name: 'Mahendra Yadav', experience: '4+ Years', rating: 4.4, image: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=400&q=80', specialty: 'Orchard Work' },
                { id: 'v6', name: 'Gurdev Singh', experience: '8+ Years', rating: 4.9, image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=400&q=80', specialty: 'Haulage Specialist' }
            ],
            variants: [
                {
                    id: '90hp-tractor',
                    name: 'Powerful 90HP 4WD Tractor',
                    price: '1800/day',
                    desc: 'High horsepower tractor for heavy plowing and large-scale operations.',
                    features: ['AC Cabin', '4WD Drive', 'Turbocharged Engine', 'Dual Clutch'],
                    image: 'https://images.unsplash.com/photo-1621460245173-0943af9610f4?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: '45hp-tractor',
                    name: 'Compact 45HP 2WD Tractor',
                    price: '1200/day',
                    desc: 'Maneuverable tractor perfect for orchard work and haulage.',
                    features: ['Fuel Efficient', 'Power Steering', 'Multi-speed PTO', 'Low Maintenance'],
                    image: 'https://images.unsplash.com/photo-1592919016327-5152ed6527fa?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'mini-rice-mill': {
            title: 'Mini Rice Mill',
            category: 'Local rice processing',
            description: 'Efficient local rice processing and milling services for small-scale farmers.',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v7', name: 'Shiv Shankar', experience: '15+ Years', rating: 4.9, image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80', specialty: 'Fine Polishing' },
                { id: 'v8', name: 'Ravi Teja', experience: '7+ Years', rating: 4.6, image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80', specialty: 'High Volume' }
            ],
            variants: [
                {
                    id: 'standard-mill',
                    name: 'Standard Processing',
                    price: '200/quintal',
                    desc: 'Standard hulling and polishing service.',
                    features: ['Hulling', 'Polishing', 'Grading'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'power-tillers': {
            title: 'Power Tillers & Rotavators',
            category: 'Soil preparation',
            description: 'High-performance soil preparation equipment available for your land. Perfect for tilling, weeding, and leveling.',
            image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v9', name: 'Gopal Krishna', experience: '5+ Years', rating: 4.5, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', specialty: 'Small Farms' },
                { id: 'v10', name: 'Arjun Das', experience: '3+ Years', rating: 4.3, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', specialty: 'Hilly Terrain' }
            ],
            variants: [
                {
                    id: 'heavy-tiller',
                    name: 'Heavy Duty Power Tiller',
                    price: '1000/day',
                    desc: 'High horsepower tiller for deep soil preparation.',
                    features: ['15HP Engine', 'Self-propelled', 'Adjustable width', 'Multi-crop compatible'],
                    image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'combine-harvester': {
            title: 'Combine Harvester Service',
            category: 'Automated harvesting',
            description: 'Automated harvesting solutions to save time and reduce grain loss. Efficiency at its finest during harvest season.',
            image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v11', name: 'Satnam Singh', experience: '12+ Years', rating: 5.0, image: 'https://images.unsplash.com/photo-1504257432389-52343af06bae?auto=format&fit=crop&w=400&q=80', specialty: 'Paddy & Wheat' },
                { id: 'v12', name: 'Vikram Brar', experience: '6+ Years', rating: 4.7, image: 'https://images.unsplash.com/photo-1521119966580-589fc8a4a76c?auto=format&fit=crop&w=400&q=80', specialty: 'Clean Grain' }
            ],
            variants: [
                {
                    id: 'standard-harvester',
                    name: 'Standard Combine Harvester',
                    price: '2500/hour',
                    desc: 'Efficient harvesting for paddy, wheat, and maize.',
                    features: ['High capacity', 'Clean grain handling', 'Low wastage', 'Expert operator'],
                    image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'fresh-vegetables': {
            title: 'Fresh Vegetables & Seeds',
            category: 'Organic produce',
            description: 'Quality seed selection and planting for the best crop yield potential. We also supply farm-fresh organic vegetables.',
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v13', name: 'Laxmi Devi', experience: '20+ Years', rating: 4.9, image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=400&q=80', specialty: 'Organic Seeds' },
                { id: 'v14', name: 'Savitri Bai', experience: '15+ Years', rating: 4.8, image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80', specialty: 'Fresh Produce' }
            ],
            variants: [
                {
                    id: 'organic-basket',
                    name: 'Weekly Organic Basket',
                    price: '500/week',
                    desc: 'Seasonal fresh organic vegetables delivered to your doorstep.',
                    features: ['Farm fresh', '100% Organic', 'Zero pesticides', 'Eco-friendly packing'],
                    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'irrigation-systems': {
            title: 'Irrigation Systems',
            category: 'Water management',
            description: 'Customized irrigation solutions to ensure your plants get the water they need efficiently.',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v15', name: 'Naresh Kumar', experience: '8+ Years', rating: 4.7, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80', specialty: 'Drip Systems' },
                { id: 'v16', name: 'Pradeep Sahani', experience: '5+ Years', rating: 4.5, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', specialty: 'Water Planning' }
            ],
            variants: [
                {
                    id: 'drip-irrigation',
                    name: 'Drip Irrigation Setup',
                    price: '15000/acre',
                    desc: 'Precision water delivery directly to the roots.',
                    features: ['Water saving', 'Nutrient delivery', 'Low maintenance', 'Automated timer'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'soil-analysis': {
            title: 'Soil Analysis',
            category: 'Scientific farming',
            description: 'Comprehensive soil testing to optimize your fertilization and planting strategy.',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v17', name: 'Dr. Ramesh Prasad', experience: '12+ Years', rating: 4.9, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80', specialty: 'Soil Nutrients' },
                { id: 'v18', name: 'Megha Sharma', experience: '4+ Years', rating: 4.6, image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80', specialty: 'Lab Testing' }
            ],
            variants: [
                {
                    id: 'comprehensive-test',
                    name: 'Standard Nutrient Analysis',
                    price: '1500/sample',
                    desc: 'Detailed report on N-P-K levels and pH balance.',
                    features: ['NPK Status', 'Micronutrient check', 'pH Level', 'Fertilizer recommendation'],
                    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80'
                }
            ]
        }
    },
    hi: {
        'drone-spraying': {
            title: 'ड्रोन छिड़काव सेवा',
            category: 'कीटनाशक और उर्वरक छिड़काव',
            description: 'उन्नत ड्रोन तकनीक का उपयोग करके सटीक कीटनाशक और उर्वरक अनुप्रयोग। वह उपकरण चुनें जो आपके खेत के आकार और फसल की आवश्यकताओं के लिए सबसे उपयुक्त हो।',
            image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v1', name: 'राजेश कुमार', experience: '5+ साल', rating: 4.8, image: 'https://images.unsplash.com/photo-1540569014015-19a7ee504e3a?auto=format&fit=crop&w=400&q=80', specialty: 'धान और मक्का' },
                { id: 'v2', name: 'सुरेश वर्मा', experience: '3+ साल', rating: 4.5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', specialty: 'कपास और मिर्च' },
                { id: 'v3', name: 'अनिल अग्रवाल', experience: '6+ साल', rating: 4.9, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', specialty: 'सभी फसलें' }
            ],
            variants: [
                {
                    id: 'heavy-duty-drone',
                    name: 'तद्योगिक हेवी-ड्यूटी ड्रोन',
                    price: '800/एकड़',
                    desc: '30L पेलोड ले जाने में सक्षम, बड़े बागानों के लिए आदर्श।',
                    features: ['30L टैंक की क्षमता', 'बाधा निवारण रडार', 'उच्च सटीकता जीपीएस', 'दोहरी छिड़काव तकनीक'],
                    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 'precision-drone',
                    name: 'प्रिसिजन एजी ड्रोन',
                    price: '500/एकड़',
                    desc: 'उच्च परिशुद्धता नोजल नियंत्रण वाले छोटे से मध्यम खेतों के लिए डिज़ाइन किया गया।',
                    features: ['10L टैंक की क्षमता', 'मैनुअल और ऑटो मोड', 'फास्ट बैटरी स्वाइप', 'टेरेन फ़ॉलोइंग'],
                    image: 'https://images.unsplash.com/photo-1473960566675-2bad3318288e?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'tractor-rental': {
            title: 'ट्रैक्टर किराए पर लेने की सेवाएँ',
            category: 'भारी-भरकम कृषि आवश्यकताएँ',
            description: 'आपकी सभी भारी-भरकम कृषि आवश्यकताओं के लिए बहुमुखी ट्रैक्टर बेड़ा उपलब्ध है। अपने उपकरणों के आधार पर एक शक्ति वर्ग का चयन करें।',
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v4', name: 'बलवंत सिंह', experience: '10+ साल', rating: 4.7, image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80', specialty: 'गहरी जुताई' },
                { id: 'v5', name: 'महेंद्र यादव', experience: '4+ साल', rating: 4.4, image: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=400&q=80', specialty: 'बाग का काम' },
                { id: 'v6', name: 'गुरदेव सिंह', experience: '8+ साल', rating: 4.9, image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=400&q=80', specialty: 'माल ढुलाई विशेषज्ञ' }
            ],
            variants: [
                {
                    id: '90hp-tractor',
                    name: 'शक्तिशाली 90HP 4WD ट्रैक्टर',
                    price: '1800/दिन',
                    desc: 'भारी जुताई और बड़े पैमाने पर संचालन के लिए उच्च हॉर्सपावर ट्रैक्टर।',
                    features: ['एसी केबिन', '4WD ड्राइव', 'टर्बोचार्ज्ड इंजन', 'डुअल क्लच'],
                    image: 'https://images.unsplash.com/photo-1621460245173-0943af9610f4?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: '45hp-tractor',
                    name: 'कॉम्पैक्ट 45HP 2WD ट्रैक्टर',
                    price: '1200/दिन',
                    desc: 'बागवानी कार्य और ढुलाई के लिए उपयुक्त फुर्तीला ट्रैक्टर।',
                    features: ['ईंधन कुशल', 'पावर स्टीयरिंग', 'मल्टी-स्पीड पीटीओ', 'कम रखरखाव'],
                    image: 'https://images.unsplash.com/photo-1592919016327-5152ed6527fa?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'mini-rice-mill': {
            title: 'मिनी राइस मिल',
            category: 'स्थानीय चावल प्रसंस्करण',
            description: 'छोटे पैमाने के किसानों के लिए कुशल स्थानीय चावल प्रसंस्करण और मिलिंग सेवाएँ।',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v7', name: 'शिव शंकर', experience: '15+ साल', rating: 4.9, image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80', specialty: 'बढ़िया पॉलिशिंग' },
                { id: 'v8', name: 'रवि तेजा', experience: '7+ साल', rating: 4.6, image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80', specialty: 'अधिक मात्रा' }
            ],
            variants: [
                {
                    id: 'standard-mill',
                    name: 'मानक प्रसंस्करण',
                    price: '200/क्विंटल',
                    desc: 'मानक हूलिंग और पॉलिशिंग सेवा।',
                    features: ['हूलिंग', 'पॉलिशिंग', 'ग्रेडिंग'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'power-tillers': {
            title: 'पावर टिलर और रोटावेटर',
            category: 'मिट्टी की तैयारी',
            description: 'आपकी भूमि के लिए उपलब्ध उच्च प्रदर्शन वाली मिट्टी तैयार करने के उपकरण। जुताई, निराई और समतल करने के लिए बिल्कुल सही।',
            image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v9', name: 'गोपाल कृष्ण', experience: '5+ साल', rating: 4.5, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', specialty: 'छोटे खेत' },
                { id: 'v10', name: 'अर्जुन दास', experience: '3+ साल', rating: 4.3, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', specialty: 'पहाड़ी इलाका' }
            ],
            variants: [
                {
                    id: 'heavy-tiller',
                    name: 'हेवी ड्यूटी पावर टिलर',
                    price: '1000/दिन',
                    desc: 'मिट्टी की गहरी तैयारी के लिए उच्च अश्वशक्ति वाला टिलर।',
                    features: ['15HP इंजन', 'स्व-चालित', 'समायोज्य चौड़ाई', 'बहु-फसल संगत'],
                    image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'combine-harvester': {
            title: 'कंबाइन हार्वेस्टर सेवा',
            category: 'स्वचालित कटाई',
            description: 'समय बचाने और अनाज के नुकसान को कम करने के लिए स्वचालित कटाई समाधान। कटाई के मौसम के दौरान सर्वोत्तम दक्षता।',
            image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v11', name: 'सतनाम सिंह', experience: '12+ साल', rating: 5.0, image: 'https://images.unsplash.com/photo-1504257432389-52343af06bae?auto=format&fit=crop&w=400&q=80', specialty: 'धान और गेहूं' },
                { id: 'v12', name: 'विक्रम बराड़', experience: '6+ साल', rating: 4.7, image: 'https://images.unsplash.com/photo-1521119966580-589fc8a4a76c?auto=format&fit=crop&w=400&q=80', specialty: 'साफ अनाज' }
            ],
            variants: [
                {
                    id: 'standard-harvester',
                    name: 'मानक कंबाइन हार्वेस्टर',
                    price: '2500/घंटा',
                    desc: 'धान, गेहूं और मक्का के लिए कुशल कटाई।',
                    features: ['उच्च क्षमता', 'साफ अनाज हैंडलिंग', 'कम बर्बादी', 'विशेषज्ञ ऑपरेटर'],
                    image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'fresh-vegetables': {
            title: 'ताजी सब्जियां और बीज',
            category: 'जैविक उपज',
            description: 'सर्वोत्तम फसल उपज क्षमता के लिए गुणवत्तापूर्ण बीज चयन और रोपण। हम खेत से ताजी जैविक सब्जियां भी प्रदान करते हैं।',
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v13', name: 'लक्ष्मी देवी', experience: '20+ साल', rating: 4.9, image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=400&q=80', specialty: 'जैविक बीज' },
                { id: 'v14', name: 'सावित्री बाई', experience: '15+ साल', rating: 4.8, image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80', specialty: 'ताजी उपज' }
            ],
            variants: [
                {
                    id: 'organic-basket',
                    name: 'साप्ताहिक जैविक टोकरी',
                    price: '500/सप्ताह',
                    desc: 'आपके दरवाजे पर वितरित मौसमी ताजी जैविक सब्जियां।',
                    features: ['खेत से ताजा', '100% जैविक', 'शून्य कीटनाशक', 'पर्यावरण के अनुकूल पैकिंग'],
                    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'irrigation-systems': {
            title: 'सिंचाई प्रणाली',
            category: 'जल प्रबंधन',
            description: 'आपके पौधों को कुशलतापूर्वक आवश्यक पानी पहुंचाने के लिए अनुकूलित सिंचाई समाधान।',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v15', name: 'नरेश कुमार', experience: '8+ साल', rating: 4.7, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80', specialty: 'ड्रिप सिस्टम' },
                { id: 'v16', name: 'प्रदीप साहनी', experience: '5+ साल', rating: 4.5, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', specialty: 'जल योजना' }
            ],
            variants: [
                {
                    id: 'drip-irrigation',
                    name: 'ड्रिप सिंचाई सेटअप',
                    price: '15000/एकड़',
                    desc: 'सीधे जड़ों तक सटीक जल वितरण।',
                    features: ['पानी की बचत', 'पोषक तत्व वितरण', 'कम रखरखाव', 'स्वचालित टाइमर'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'soil-analysis': {
            title: 'मिट्टी विश्लेषण',
            category: 'वैज्ञानिक खेती',
            description: 'आपके निषेचन और रोपण रणनीति को अनुकूलित करने के लिए व्यापक मिट्टी परीक्षण।',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v17', name: 'डॉ. रमेश प्रसाद', experience: '12+ साल', rating: 4.9, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80', specialty: 'मिट्टी के पोषक तत्व' },
                { id: 'v18', name: 'मेघा शर्मा', experience: '4+ साल', rating: 4.6, image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80', specialty: 'लैब टेस्टिंग' }
            ],
            variants: [
                {
                    id: 'comprehensive-test',
                    name: 'मानक पोषक तत्व विश्लेषण',
                    price: '1500/नमूना',
                    desc: 'एन-पी-के स्तर और पीएच संतुलन पर विस्तृत रिपोर्ट।',
                    features: ['एनपीके स्थिति', 'सूक्ष्म पोषक तत्व जांच', 'पीएच स्तर', 'उर्वरक सिफारिश'],
                    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80'
                }
            ]
        }
    },
    te: {
        'drone-spraying': {
            title: 'డ్రోన్ స్ప్రేయింగ్ సేవ',
            category: 'పురుగుమందులు & ఎరువుల స్ప్రేయింగ్',
            description: 'అధునాతన డ్రోన్ సాంకేతికతను ఉపయోగించి ఖచ్చితమైన పురుగుమందులు మరియు ఎరువుల అప్లికేషన్. మీ పొలం పరిమాణం మరియు పంట అవసరాలకు బాగా సరిపోయే పరికరాలను ఎంచుకోండి.',
            image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v1', name: 'రాజేష్ కుమార్', experience: '5+ ఏళ్లు', rating: 4.8, image: 'https://images.unsplash.com/photo-1540569014015-19a7ee504e3a?auto=format&fit=crop&w=400&q=80', specialty: 'వరి & మొక్కజొన్న' },
                { id: 'v2', name: 'సురేష్ వర్మ', experience: '3+ ఏళ్లు', rating: 4.5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', specialty: 'పత్తి & మిరప' },
                { id: 'v3', name: 'అనిల్ అగర్వాల్', experience: '6+ ఏళ్లు', rating: 4.9, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', specialty: 'అన్ని పంటలు' }
            ],
            variants: [
                {
                    id: 'heavy-duty-drone',
                    name: 'ఇండస్ట్రియల్ హెవీ డ్యూటీ డ్రోన్',
                    price: '800/ఎకరా',
                    desc: '30L ప్లేలోడ్ మోయగల సామర్థ్యం, పెద్ద తోటలకు అనువైనది.',
                    features: ['30L ట్యాంక్ సామర్థ్యం', 'అడ్డంకులను నివారించే రాడార్', 'హై ఆక్యురేసీ GPS', 'డ్యూయల్ స్ప్రేయింగ్'],
                    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 'precision-drone',
                    name: 'ప్రెసిషన్ ఏజీ డ్రోన్',
                    price: '500/ఎకరా',
                    desc: 'చిన్న నుండి మధ్యతరహా పొలాల కోసం తయారు చేయబడింది.',
                    features: ['10L ట్యాంక్ సామర్థ్యం', 'మాన్యువల్ & ఆటో మోడ్స్', 'ファスト बॅటరీ మార్పు', 'టెర్రైన్ ఫాలోయింగ్'],
                    image: 'https://images.unsplash.com/photo-1473960566675-2bad3318288e?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'tractor-rental': {
            title: 'ట్రాక్టర్ అద్దె సేవలు',
            category: 'భారీ వ్యవసాయ అవసరాలు',
            description: 'మీ అన్ని భారీ వ్యవసాయ అవసరాల కోసం బహుముఖ ట్రాక్టర్ విమానం అందుబాటులో ఉంది.',
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v4', name: 'బల్వంత్ సింగ్', experience: '10+ ఏళ్లు', rating: 4.7, image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80', specialty: 'లోతైన దున్నడం' },
                { id: 'v5', name: 'మహేంద్ర యాదవ్', experience: '4+ ఏళ్లు', rating: 4.4, image: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=400&q=80', specialty: 'తోట పని' },
                { id: 'v6', name: 'గురుదేవ్ సింగ్', experience: '8+ ఏళ్లు', rating: 4.9, image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=400&q=80', specialty: 'రవాణా నిపుణుడు' }
            ],
            variants: [
                {
                    id: '90hp-tractor',
                    name: 'శక్తివంతమైన 90HP 4WD ట్రాక్టర్',
                    price: '1800/రోజు',
                    desc: 'భారీ దున్నడం మరియు పెద్ద ఎత్తున కార్యకలాపాల కోసం అధిక హార్స్‌పవర్ ట్రాక్టర్.',
                    features: ['AC క్యాబిన్', '4WD డ్రైవ్', 'టర్బోచార్జ్డ్ ఇంజిన్', 'డ్యూయల్ క్లచ్'],
                    image: 'https://images.unsplash.com/photo-1621460245173-0943af9610f4?auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: '45hp-tractor',
                    name: 'కాంపాక్ట్ 45HP 2WD ట్రాక్టర్',
                    price: '1200/రోజు',
                    desc: 'పండ్ల తోటల పనికి మరియు రవాణాకు సరైన ట్రాక్టర్.',
                    features: ['ఇంధన సామర్థ్యం', 'పవర్ స్టీరింగ్', 'మల్టీ-స్పీడ్ PTO', 'తక్కువ నిర్వహణ'],
                    image: 'https://images.unsplash.com/photo-1592919016327-5152ed6527fa?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'mini-rice-mill': {
            title: 'మినీ రైస్ మిల్లు',
            category: 'స్థానిక బియ్యం ప్రాసెసింగ్',
            description: 'చిన్న తరహా రైతుల కోసం సమర్థవంతమైన స్థానిక బియ్యం ప్రాసెసింగ్ మరియు మిల్లింగ్ సేవలు.',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v7', name: 'శివ శంకర్', experience: '15+ ఏళ్లు', rating: 4.9, image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80', specialty: 'ఫైన్ పాలిషింగ్' },
                { id: 'v8', name: 'రవితేజ', experience: '7+ ఏళ్లు', rating: 4.6, image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80', specialty: 'హై వాల్యూమ్' }
            ],
            variants: [
                {
                    id: 'standard-mill',
                    name: 'ప్రామాణిక ప్రాసెసింగ్',
                    price: '200/క్వింటా',
                    desc: 'ప్రామాణిక హల్లింగ్ మరియు పాలిషింగ్ సేవ.',
                    features: ['హల్లింగ్', 'పాలిషింగ్', 'గ్రేడింగ్'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'power-tillers': {
            title: 'పవర్ టిల్లర్స్ & రోటవేటర్లు',
            category: 'నేల తయారీ',
            description: 'మీ భూమి కోసం అధిక-పనితీరు గల నేల తయారీ పరికరాలు అందుబాటులో ఉన్నాయి. దున్నడానికి, కలుపు తీయడానికి మరియు చదును చేయడానికి ఉత్తమమైనవి.',
            image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v9', name: 'గోపాల కృష్ణ', experience: '5+ ఏళ్లు', rating: 4.5, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', specialty: 'చిన్న పొలాలు' },
                { id: 'v10', name: 'అర్జున్ దాస్', experience: '3+ ఏళ్లు', rating: 4.3, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', specialty: 'కొండ ప్రాంతం' }
            ],
            variants: [
                {
                    id: 'heavy-tiller',
                    name: 'హెవీ డ్యూటీ పవర్ టిల్లర్',
                    price: '1000/రోజు',
                    desc: 'లోతైన నేల తయారీ కోసం అధిక హార్స్‌పవర్ టిల్లర్.',
                    features: ['15HP ఇంజిన్', 'సెల్ఫ్ ప్రొపెల్డ్', 'సర్దుబాటు వెడల్పు', 'బహుళ పంటలకు అనుకూలం'],
                    image: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'combine-harvester': {
            title: 'కంబైన్ హార్వెస్టర్ సేవ',
            category: 'ఆటోమేటెడ్ హార్వెస్టింగ్',
            description: 'సమయాన్ని ఆదా చేయడానికి మరియు ధాన్యం నష్టాన్ని తగ్గించడానికి ఆటోమేటెడ్ హార్వెస్టింగ్ సొల్యూషన్స్. హార్వెస్ట్ సీజన్‌లో అత్యుత్తమ సామర్థ్యం.',
            image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v11', name: 'సత్నామ్ సింగ్', experience: '12+ ఏళ్లు', rating: 5.0, image: 'https://images.unsplash.com/photo-1504257432389-52343af06bae?auto=format&fit=crop&w=400&q=80', specialty: 'వరి & గోధుమ' },
                { id: 'v12', name: 'విక్రమ్ బ్రార్', experience: '6+ ఏళ్లు', rating: 4.7, image: 'https://images.unsplash.com/photo-1521119966580-589fc8a4a76c?auto=format&fit=crop&w=400&q=80', specialty: 'శుభ్రమైన ధాన్యం' }
            ],
            variants: [
                {
                    id: 'standard-harvester',
                    name: 'ప్రామాణిక కంబైన్ హార్వెస్టర్',
                    price: '2500/గంట',
                    desc: 'వరి, గోధుమ మరియు మొక్కజొన్న కోసం సమర్థవంతమైన కోత.',
                    features: ['అధిక సామర్థ్యం', 'శుభ్రమైన ధాన్యం నిర్వహణ', 'తక్కువ వృధా', 'నిపుణుడు ఆపరేటర్'],
                    image: 'https://images.unsplash.com/photo-1594411133379-994191307527?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'fresh-vegetables': {
            title: 'తాజా కూరగాయలు & విత్తనాలు',
            category: 'సేంద్రీయ ఉత్పత్తులు',
            description: 'ఉత్తమ పంట దిగుబడి సామర్థ్యం కోసం నాణ్యమైన విత్తన ఎంపిక మరియు నాటడం. మేము పొలంలో పండించిన తాజా సేంద్రీయ కూరగాయలను కూడా సరఫరా చేస్తాము.',
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v13', name: 'లక్ష్మి దేవి', experience: '20+ ఏళ్లు', rating: 4.9, image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=400&q=80', specialty: 'సేంద్రీయ విత్తనాలు' },
                { id: 'v14', name: 'సావిత్రి బాయి', experience: '15+ ఏళ్లు', rating: 4.8, image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80', specialty: 'తాజా ఉత్పత్తులు' }
            ],
            variants: [
                {
                    id: 'organic-basket',
                    name: 'వారపు సేంద్రీయ బాస్కెట్',
                    price: '500/వారం',
                    desc: 'సీజనల్ తాజా సేంద్రీయ కూరగాయలు మీ ఇంటి వద్దకే డెలివరీ చేయబడతాయి.',
                    features: ['పొలం నుండి తాజా', '100% సేంద్రీయ', 'సున్నా పురుగుమందులు', 'పర్యావరణ అనుకూల ప్యాకింగ్'],
                    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'irrigation-systems': {
            title: 'నీటిపారుదల వ్యవస్థలు',
            category: 'నీటి నిర్వహణ',
            description: 'మీ మొక్కలకు అవసరమైన నీటిని సమర్థవంతంగా అందించడానికి అనుకూలీకరించిన నీటిపారుదల పరిష్కారాలు.',
            image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v15', name: 'నరేష్ కుమార్', experience: '8+ ఏళ్లు', rating: 4.7, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80', specialty: 'డ్రిప్ సిస్టమ్స్' },
                { id: 'v16', name: 'ప్రదీప్ సహాని', experience: '5+ ఏళ్లు', rating: 4.5, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', specialty: 'నీటి ప్రణాళిక' }
            ],
            variants: [
                {
                    id: 'drip-irrigation',
                    name: 'డ్రిప్ ఇరిగేషన్ సెటప్',
                    price: '15000/ఎకరా',
                    desc: 'నేరుగా వేర్లకు ఖచ్చితమైన నీటి సరఫరా.',
                    features: ['నీటి ఆదా', 'పోషకాల డెలివరీ', 'తక్కువ నిర్వహణ', 'ఆటోమేటెడ్ టైమర్'],
                    image: 'https://images.unsplash.com/photo-1590243677390-442203362a93?auto=format&fit=crop&w=600&q=80'
                }
            ]
        },
        'soil-analysis': {
            title: 'నేల విశ్లేషణ',
            category: 'సైంటిఫిక్ ఫార్మింగ్',
            description: 'మీ ఎరువులు మరియు నాటడం వ్యూహాన్ని ఆప్టిమైజ్ చేయడానికి సమగ్ర నేల పరీక్ష.',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
            vendors: [
                { id: 'v17', name: 'డాక్టర్ రమేష్ ప్రసాద్', experience: '12+ ఏళ్లు', rating: 4.9, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80', specialty: 'నేల పోషకాలు' },
                { id: 'v18', name: 'మేఘా శర్మ', experience: '4+ ఏళ్లు', rating: 4.6, image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80', specialty: 'ల్యాబ్ టెస్టింగ్' }
            ],
            variants: [
                {
                    id: 'comprehensive-test',
                    name: 'ప్రామాణిక పోషకాల విశ్లేషణ',
                    price: '1500/నమూనా',
                    desc: 'N-P-K స్థాయిలు మరియు pH బ్యాలెన్స్‌పై వివరణాత్మక నివేదిక.',
                    features: ['NPK స్థితి', 'సూక్ష్మపోషకాల తనిఖీ', 'pH స్థాయి', 'ఎరువుల సిఫార్సు'],
                    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80'
                }
            ]
        }
    }
}
