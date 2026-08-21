import React, { useState } from 'react';
import { Cpu, Layers, Radio, Server, Bot, Layout, CheckCircle2, Zap } from 'lucide-react';
import { hardwareComponents } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

export const HardwareArchitecture: React.FC = () => {
  const { language, trans } = useLanguage();
  const [activeTab, setActiveTab] = useState<'hardware' | 'architecture'>('hardware');
  const [selectedLayer, setSelectedLayer] = useState<number>(1);

  const architectureLayers = [
    {
      id: 1,
      name: language === 'mr' ? 'शेत सेन्सिंग थर (Sensing Layer)' : language === 'hi' ? 'खेत सेंसिंग लेयर' : 'Field Sensing Layer',
      icon: Cpu,
      tech: 'Capacitive Probes, DS18B20, Modbus RS485 NPK',
      desc: language === 'mr' 
        ? 'मुळांच्या कार्यक्षेत्रात बसवलेले सेन्सर मातीतील ओलावा, तापमान, सामू (pH) आणि NPK खतांचे प्रमाण अचूक मोजतात.'
        : language === 'hi'
        ? 'जड़ों के पास लगे सेंसर मिट्टी की नमी, तापमान, पीएच और एनपीके पोषक तत्वों को सटीकता से मापते हैं।'
        : 'Probes installed directly in active root zone to capture volumetric moisture, thermal dynamics, pH electrode potential, and NPK nutrient ions without electrochemical corrosion.',
    },
    {
      id: 2,
      name: language === 'mr' ? 'डिव्हाइस एज थर (Edge Layer)' : language === 'hi' ? 'डिवाइस एज लेयर' : 'Device Edge Layer',
      icon: Zap,
      tech: 'ESP32 IoT Controller, 12-bit ADC, MAX485 Transceiver',
      desc: language === 'mr'
        ? 'ESP32 मायक्रोकंट्रोलर अॅनालॉग व्होल्टेजचे डिजिटायझेशन करतो आणि सेन्सर डेटा JSON फॉरमॅटमध्ये रूपांतरित करतो.'
        : language === 'hi'
        ? 'ESP32 माइक्रोकंट्रोलर एनालॉग डेटा को डिजिटल में बदलकर JSON संदेशों में प्रोसेस करता है।'
        : 'Dual-core ESP32 microcontroller digitizes analog voltages, computes moving average filters, and translates Modbus RTU telemetry into structured JSON messages.',
    },
    {
      id: 3,
      name: language === 'mr' ? 'कम्युनिकेशन थर (Communication)' : language === 'hi' ? 'कम्युनिकेशन लेयर' : 'Communication Protocol Layer',
      icon: Radio,
      tech: 'Wi-Fi 802.11 b/g/n, MQTT / REST over SSL',
      desc: language === 'mr'
        ? 'क्लाउड सर्व्हरवर सुरक्षितपणे डेटा ट्रान्सफर करतो. नेटवर्क नसल्यास स्थानिक मेमरीमध्ये डेटा साठवतो.'
        : language === 'hi'
        ? 'क्लाउड सर्वर पर सुरक्षित डेटा भेजता है। नेटवर्क न होने पर लोकल बफर में सेव करता है।'
        : 'Transmits encrypted telemetry packets to cloud server. Supports offline buffer storage on local EEPROM when network signal drops.',
    },
    {
      id: 4,
      name: language === 'mr' ? 'क्लाउड आणि डेटाबेस थर' : language === 'hi' ? 'क्लाउड और डेटाबेस लेयर' : 'Cloud & Database Layer',
      icon: Server,
      tech: 'Node.js Express Server, Time-Series Storage, REST Bus',
      desc: language === 'mr'
        ? 'ऐतिहासिक डेटाची नोंद ठेवतो, अलर्ट मर्यादा तपासतो आणि ॲपला डेटा पुरवतो.'
        : language === 'hi'
        ? 'ऐतिहासिक डेटा स्टोर करता है, अलर्ट लिमिट जांचता है और ऐप को डेटा भेजता है।'
        : 'Maintains long-term time-series readings, evaluates threshold alerts, and serves API endpoints for frontend dashboards and pump relay triggers.',
    },
    {
      id: 5,
      name: language === 'mr' ? 'एआय आणि बुद्धिमत्ता थर' : language === 'hi' ? 'एआई इंटेलिजेंस लेयर' : 'Intelligence & AI Layer',
      icon: Bot,
      tech: 'Gemini 3.6 Flash Agronomy Engine, Computer Vision',
      desc: language === 'mr'
        ? 'पिकांची शिफारस, अचूक पाणी नियोजन आणि पानांचे फोटो तपासून रोग निदान करतो.'
        : language === 'hi'
        ? 'सटीक फसल सलाह, स्मार्ट सिंचाई सिफारिश और फोटो द्वारा रोग पहचान करता है।'
        : 'Generates precision irrigation advisories, evaluates crop match suitability rankings, and provides image-based plant disease diagnostic reports.',
    },
    {
      id: 6,
      name: language === 'mr' ? 'शेतकरी ॲप व डॅशबोर्ड थर' : language === 'hi' ? 'किसान ऐप और डैशबोर्ड लेयर' : 'Application & Farmer UI Layer',
      icon: Layout,
      tech: 'React + Tailwind Web Dashboard, AgriAI Chatbot',
      desc: language === 'mr'
        ? 'शेतकऱ्यांना सोप्या भाषेत लाईव्ह सेन्सर, पाणी चालू/बंद बटण आणि हवामान दाखवणारा डॅशबोर्ड.'
        : language === 'hi'
        ? 'किसानों के लिए आसान भाषा में लाइव सेंसर, मोटर ऑन/ऑफ बटन और मौसम का डैशबोर्ड।'
        : 'Responsive web application providing live sensor gauges, historical Recharts analytics, pump switches, and multilingual chatbot advisory.',
    },
  ];

  const getLocalizedHardwareComponents = () => {
    return [
      {
        name: language === 'mr' ? 'कॅपॅसिटिव्ह माती ओलावा सेन्सर' : language === 'hi' ? 'कैपेसिटिव मृदा नमी सेंसर' : 'Capacitive Soil Moisture Sensor v1.2',
        role: language === 'mr' ? 'मातीमधील पाण्याचे प्रमाण (ओलावा %) सुरक्षितपणे व न गंजता अचूक मोजतो.' : language === 'hi' ? 'मिट्टी में पानी की मात्रा (नमी %) को बिना जंग लगे सटीकता से मापता है।' : 'Measures soil volumetric water content safely without corrosion.',
        spec: language === 'mr' ? 'गंज-रोधक कोटिंग, ०-३.३V आउटपुट, ३.३V-५V कार्य' : language === 'hi' ? 'जंग-रोधी कोटिंग, 0-3.3V आउटपुट, 3.3V-5V ऑपरेटिंग' : 'Corrosion resistant, Analog Output 0-3.3V, Operating Voltage 3.3V - 5V',
        icon: '💧',
      },
      {
        name: language === 'mr' ? 'वॉटरप्रूफ माती तापमान प्रोब (DS18B20)' : language === 'hi' ? 'वाटरप्रूफ मृदा तापमान प्रोब' : 'DS18B20 Waterproof Soil Temp Probe',
        role: language === 'mr' ? 'ओल्या मातीमध्ये मुळांजवळील अचूक तापमान मोजण्यासाठी अत्यंत उपयुक्त.' : language === 'hi' ? 'गीली मिट्टी में जड़ों के पास सटीक तापमान मापने के लिए उपयोगी।' : 'Accurate thermal readings in wet or abrasive soil environments.',
        spec: language === 'mr' ? '-५५°C ते +१२५°C श्रेणी, डिजिटल १-वायर, स्टेनलेस स्टील कॅप्सूल' : language === 'hi' ? '-55°C से +125°C रेंज, डिजिटल 1-वायर, स्टेनलेस स्टील' : '-55°C to +125°C range, 1-Wire Digital interface, Stainless steel capsule',
        icon: '🌡️',
      },
      {
        name: language === 'mr' ? 'माती सामू (pH) सेन्सर मॉड्यूल' : language === 'hi' ? 'मृदा पीएच (pH) सेंसर मॉड्यूल' : 'Industrial Soil pH Sensor Module',
        role: language === 'mr' ? 'माती आम्लयुक्त आहे की अल्कधर्मी (pH ०-१४) हे मोजून योग्य खत देण्यास मदत करतो.' : language === 'hi' ? 'मिट्टी की अम्लीयता या क्षारीयता (pH 0-14) को सटीकता से मापता है।' : 'Measures soil hydrogen-ion activity (acidity / alkalinity).',
        spec: language === 'mr' ? 'pH श्रेणी ०-१४, उच्च अचूक इलेक्ट्रोड, बीएनसी अँप्लिफायर बोर्ड' : language === 'hi' ? 'pH रेंज 0-14, उच्च परिशुद्धता इलेक्ट्रोड, एम्पलीफायर' : 'pH range 0-14, High precision electrode, BNC connector with amplifier board',
        icon: '🧪',
      },
      {
        name: language === 'mr' ? '७-इन-१ माती NPK व पोषण सेन्सर' : language === 'hi' ? '7-इन-1 मृदा NPK एवं पोषण सेंसर' : '7-in-1 Soil NPK & EC Sensor (RS485 Modbus)',
        role: language === 'mr' ? 'मातीतील नायट्रोजन, फॉस्फरस, पोटॅश (NPK) आणि क्षारता एकाच वेळी मोजतो.' : language === 'hi' ? 'मिट्टी में नाइट्रोजन, फास्फोरस, पोटाश और उर्वरक स्तर को एक साथ मापता है।' : 'Simultaneously monitors Nitrogen, Phosphorus, Potassium & Conductivity.',
        spec: language === 'mr' ? 'मोडबस आरटीयू, आरएस४८५ इंटरफेस, व्हॅक्यूम इपॉक्सी कोटिंग' : language === 'hi' ? 'मोडबस आरटीयू, आरएस485 इंटरफ़ेस, वैक्यूम एपॉक्सी' : 'Modbus RTU protocol, RS485 interface, Vacuum epoxy encapsulated probes',
        icon: '🌱',
      },
      {
        name: language === 'mr' ? 'हवामान तापमान व आर्द्रता सेन्सर (DHT22)' : language === 'hi' ? 'वायु तापमान एवं आर्द्रता सेंसर' : 'DHT22 Air Temp & Humidity Sensor',
        role: language === 'mr' ? 'पिकांच्या आजूबाजूच्या हवेतील उष्णता आणि हवेतील बाष्प (दमटपणा) मोजतो.' : language === 'hi' ? 'फसलों के आसपास की हवा में गर्मी और नमी को मापता है।' : 'Monitors ambient climate micro-environment around crop canopy.',
        spec: language === 'mr' ? 'तापमान अचूकता ±०.५°C, आर्द्रता अचूकता ±२% RH' : language === 'hi' ? 'तापमान सटीकता ±0.5°C, आर्द्रता सटीकता ±2% RH' : 'Temp accuracy ±0.5°C, Humidity accuracy ±2% RH, Digital signal output',
        icon: '🌤️',
      },
      {
        name: language === 'mr' ? 'पाऊस ओळख सेन्सर मॉड्यूल' : language === 'hi' ? 'बारिश पहचान सेंसर' : 'Raindrops Detection Module',
        role: language === 'mr' ? 'पाऊस पडताच पाण्याची मोटर बंद ठेवण्यासाठी तत्काळ सूचना देतो.' : language === 'hi' ? 'बारिश शुरू होते ही पानी की मोटर बंद रखने के लिए संकेत देता है।' : 'Detects onset of precipitation to prevent unnecessary water pump activation.',
        spec: language === 'mr' ? 'निकेल-प्लेटेड डबल साइड बोर्ड, डिजिटल व ॲनालॉग ट्रिगर' : language === 'hi' ? 'निकल-प्लेटेड डबल साइड बोर्ड, डिजिटल व एनालॉग ट्रिगर' : 'Nickel-plated double sided board, Digital/Analog output trigger',
        icon: '🌧️',
      },
      {
        name: language === 'mr' ? 'सूर्यप्रकाश तीव्रता सेन्सर (BH1750)' : language === 'hi' ? 'सूर्यप्रकाश तीव्रता सेंसर' : 'BH1750 Light Intensity Sensor',
        role: language === 'mr' ? 'पिकांना मिळणाऱ्या सूर्यप्रकाशाची तीव्रता व प्रकाशसंश्लेषण मोजतो.' : language === 'hi' ? 'फसलों को मिलने वाली धूप की मात्रा व तीव्रता मापता है।' : 'Measures photosynthetic photon flux & solar radiation exposure.',
        spec: language === 'mr' ? '१ - ६५५३५ लक्स श्रेणी, आय२सी बस इंटरफेस, १६-बिट कन्व्हर्टर' : language === 'hi' ? '1 - 65535 लक्स रेंज, I2C इंटरफ़ेस, 16-बिट कनवर्टर' : '1 - 65535 lx range, I2C bus interface, Built-in 16-bit AD converter',
        icon: '☀️',
      },
      {
        name: language === 'mr' ? 'पाण्याच्या टाकीची पातळी सेन्सर' : language === 'hi' ? 'जल स्तर सेंसर (वाटर टैंक)' : 'Ultrasonic Water Level Sensor (HC-SR04)',
        role: language === 'mr' ? 'शेतातील हौद किंवा पाण्याच्या टाकीत किती पाणी शिल्लक आहे ते मोजतो.' : language === 'hi' ? 'खेत के हौद या पानी की टंकी में उपलब्ध पानी का स्तर मापता है।' : 'Monitors overhead irrigation reservoir & water storage tank capacity.',
        spec: language === 'mr' ? 'श्रेणी २ सेमी - ४०० सेमी, विना-स्पर्श मोजणी, ट्रिगर/इको पल्स' : language === 'hi' ? 'रेंज 2 सेमी - 400 सेमी, गैर-संपर्क मापन' : 'Range 2cm - 400cm, Non-contact measurement, Trigger/Echo pulse',
        icon: '🚰',
      },
      {
        name: language === 'mr' ? 'स्मार्ट कृषी IoT कंट्रोलर (ESP32)' : language === 'hi' ? 'स्मार्ट कृषि IoT कंट्रोलर' : 'ESP32 Wi-Fi & Bluetooth Microcontroller',
        role: language === 'mr' ? 'सर्व सेन्सरचा डेटा एकत्र करून मोबाईलवर पाठवतो आणि पंपाचे ऑटोमेशन सांभाळतो.' : language === 'hi' ? 'सभी सेंसर का डेटा एकत्र कर मोबाइल पर भेजता है और पंप को नियंत्रित करता है।' : 'Core IoT edge gateway processing sensor data and managing pump relay.',
        spec: language === 'mr' ? 'ड्युअल-कोर २४०MHz, ५२०KB SRAM, २.४GHz वाय-फाय व ब्लूटूथ' : language === 'hi' ? 'ड्यूल-कोर 240MHz, 520KB SRAM, 2.4GHz वाई-फाई एवं ब्लूटूथ' : 'Dual-core 240MHz, 520KB SRAM, Integrated 2.4GHz Wi-Fi & BLE 4.2, Low power sleep',
        icon: '⚡',
      },
    ];
  };

  const localizedHardwareList = getLocalizedHardwareComponents();

  return (
    <section id="hardware" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Cpu className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{trans.hardwareBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.hardwareTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base">
            {trans.hardwareSubtitle}
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex justify-center">
          <div className="bg-[#F4F5EE] p-1.5 rounded-md border border-[#1A1A1A]/10 inline-flex space-x-2 text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('hardware')}
              className={`px-5 py-2.5 rounded-md transition-all ${
                activeTab === 'hardware'
                  ? 'bg-[#507D2A] text-[#FDFCF7] shadow-2xs'
                  : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
              }`}
            >
              {trans.hardwareTabSpecs}
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-5 py-2.5 rounded-md transition-all ${
                activeTab === 'architecture'
                  ? 'bg-[#507D2A] text-[#FDFCF7] shadow-2xs'
                  : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
              }`}
            >
              {trans.hardwareTabArch}
            </button>
          </div>
        </div>

        {/* View 1: Hardware Grid */}
        {activeTab === 'hardware' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localizedHardwareList.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-md p-6 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-3xl p-2 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10">{item.icon}</span>
                    <h3 className="font-serif font-bold text-[#1A1A1A] text-base leading-tight">{item.name}</h3>
                  </div>
                  <p className="text-[#4A4A4A] text-xs leading-relaxed mb-4">{item.role}</p>
                </div>

                <div className="bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10 text-[11px] font-mono text-[#507D2A]">
                  <span className="text-[#4A4A4A] block text-[10px] uppercase font-sans font-bold">
                    {language === 'mr' ? 'तांत्रिक माहिती:' : language === 'hi' ? 'तकनीकी विवरण:' : 'Technical Specs:'}
                  </span>
                  {item.spec}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View 2: Layered Architecture Pipeline */}
        {activeTab === 'architecture' && (
          <div className="bg-white rounded-md p-6 sm:p-10 border border-[#1A1A1A]/10 shadow-2xs space-y-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {architectureLayers.map((layer) => {
                const Icon = layer.icon;
                const isSelected = selectedLayer === layer.id;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setSelectedLayer(layer.id)}
                    className={`cursor-pointer rounded-md p-5 border transition-all ${
                      isSelected
                        ? 'bg-[#507D2A] border-[#507D2A] text-[#FDFCF7] shadow-2xs'
                        : 'bg-[#F4F5EE] border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#507D2A]/10'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-10 h-10 rounded-md flex items-center justify-center ${isSelected ? 'bg-[#8AA382]/20 text-[#FDFCF7]' : 'bg-white text-[#507D2A]'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className={`text-[9px] font-mono uppercase font-bold block ${isSelected ? 'text-[#8AA382]' : 'text-[#507D2A]'}`}>
                          {language === 'mr' ? `थर ०${layer.id}` : language === 'hi' ? `लेयर 0${layer.id}` : `Layer 0${layer.id}`}
                        </span>
                        <h4 className="font-serif font-bold text-sm">{layer.name}</h4>
                      </div>
                    </div>
                    <p className={`text-[11px] font-mono mt-2 ${isSelected ? 'text-[#FDFCF7]/80' : 'text-[#4A4A4A]'}`}>{layer.tech}</p>
                  </div>
                );
              })}
            </div>

            {/* Expanded Layer Detail */}
            <div className="p-6 bg-[#507D2A] text-[#FDFCF7] rounded-md border border-[#507D2A] shadow-2xs">
              <div className="flex items-center space-x-2 text-[#8AA382] text-sm font-bold mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {language === 'mr' ? `थर ०${selectedLayer}: ` : language === 'hi' ? `लेयर 0${selectedLayer}: ` : `Layer 0${selectedLayer}: `}
                  {architectureLayers.find((l) => l.id === selectedLayer)?.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#FDFCF7]/90 font-light">
                {architectureLayers.find((l) => l.id === selectedLayer)?.desc}
              </p>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

