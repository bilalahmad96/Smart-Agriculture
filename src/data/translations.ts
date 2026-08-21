import { Language } from '../context/LanguageContext';

export interface Translations {
  // Navigation & General
  brandTitle: string;
  brandSubtitle: string;
  langSelectLabel: string;
  aiAssistantNav: string;
  dashboardNav: string;
  menuNav: string;
  closeMenu: string;
  simMode: string;
  liveMode: string;
  simNotice: string;
  switchToFixed: string;
  streamPaused: string;
  streaming: string;
  refreshBtn: string;
  
  // Navigation Categories
  navCatCore: string;
  navCatAnalytics: string;
  navCatDocs: string;
  
  // Navigation items
  navDashboard: string;
  navDashboardDesc: string;
  navChatbot: string;
  navChatbotDesc: string;
  navCrops: string;
  navCropsDesc: string;
  navIrrigation: string;
  navIrrigationDesc: string;
  navDisease: string;
  navDiseaseDesc: string;
  navAnalytics: string;
  navAnalyticsDesc: string;
  navFarms: string;
  navFarmsDesc: string;
  navHardware: string;
  navHardwareDesc: string;
  navAlerts: string;
  navAlertsDesc: string;
  navAbout: string;
  navAboutDesc: string;
  navCommunity: string;
  navCommunityDesc: string;

  // Hero Section
  heroPill: string;
  heroTitle1: string;
  heroTitleHighlight1: string;
  heroTitleHighlight2: string;
  heroSubtitle: string;
  heroCtaMonitor: string;
  heroCtaAI: string;
  heroCtaSimToggle: string;
  heroStatTelemetry: string;
  heroStatTelemetryDesc: string;
  heroStatIoT: string;
  heroStatIoTDesc: string;
  heroStatAI: string;
  heroStatAIDesc: string;
  heroStatSavings: string;
  heroStatSavingsDesc: string;
  heroNodeLive: string;
  heroSoilStatus: string;
  heroSoilStatusDesc: string;

  // Prominent Chatbot Card on Dashboard
  prominentAITitle: string;
  prominentAISubtitle: string;
  prominentAICta: string;
  categoryCrops: string;
  categoryWater: string;
  categoryWeather: string;
  categorySoil: string;
  categoryFertilizer: string;
  categoryPest: string;
  categoryPlanning: string;

  // Dashboard Telemetry
  dashTitle: string;
  dashSubtitle: string;
  soilHealthTitle: string;
  soilHealthStatus: string;
  soilHealthMoisture: string;
  soilHealthPH: string;
  soilHealthThermal: string;
  soilHealthNPK: string;
  actionableAdvice: string;
  
  // Sensor Cards & Metric Status
  sensorMoistureTitle: string;
  sensorMoistureTarget: string;
  sensorTempTitle: string;
  sensorTempTarget: string;
  sensorPHTitle: string;
  sensorPHTarget: string;
  sensorNPKTitle: string;
  sensorNPKTarget: string;
  sensorClimateTitle: string;
  sensorClimateTarget: string;

  statusLow: string;
  statusOptimal: string;
  statusHigh: string;
  statusAcidic: string;
  statusAlkaline: string;
  statusNeutral: string;
  statusNormal: string;
  statusExcellent: string;
  statusHealthy: string;
  statusModerate: string;
  statusDegraded: string;

  // Overrides / Simulation Sliders
  interactiveOverrides: string;
  interactiveSubtitle: string;
  overrideMoisture: string;
  overridePH: string;
  overrideTemp: string;
  overrideNitrogen: string;

  // Chatbot Component
  chatBadge: string;
  chatMainTitle: string;
  chatMainSubtitle: string;
  chatLiveContext: string;
  chatPlaceholder: string;
  chatSendBtn: string;
  chatCopied: string;
  chatCopy: string;
  chatListen: string;
  chatThinking: string;
  chatPromptIdeas: string;
  chatDisclaimerTitle: string;
  chatDisclaimerText: string;
  chatCloseModal: string;
  chatQuickTopics: string;

  // Crop Recommendation
  cropBadge: string;
  cropTitle: string;
  cropSubtitle: string;
  cropSuitability: string;
  cropSeason: string;
  cropWaterNeed: string;
  cropGrowthDays: string;
  cropIdealPH: string;
  cropIdealTemp: string;
  cropIdealMoisture: string;
  cropIdealNPK: string;
  cropRecCalculateBtn: string;
  cropWhySuitable: string;
  cropFilterSeason: string;
  cropFilterAll: string;
  cropFilterKharif: string;
  cropFilterRabi: string;

  // Smart Irrigation
  irrigationBadge: string;
  irrigationTitle: string;
  irrigationSubtitle: string;
  irrigationValveNode: string;
  irrigationPumpControl: string;
  irrigationAutoOn: string;
  irrigationManual: string;
  irrigationCurrentMoisture: string;
  irrigationTargetZone: string;
  irrigationPumpOnBtn: string;
  irrigationPumpOffBtn: string;
  irrigationStatusActive: string;
  irrigationStatusIdle: string;
  irrigationLogicTitle: string;
  irrigationStep1: string;
  irrigationStep2: string;
  irrigationStep3: string;
  irrigationStep4: string;
  irrigationTriggerNeeded: string;
  irrigationSufficient: string;
  irrigationActionOpen: string;
  irrigationActionHold: string;
  irrigationSafetyNotice: string;

  // Disease Detection
  diseaseBadge: string;
  diseaseTitle: string;
  diseaseSubtitle: string;
  diseaseUploadTitle: string;
  diseaseClickOrDrag: string;
  diseaseFileLimit: string;
  diseaseSelectDemo: string;
  diseaseDescribeSymptoms: string;
  diseaseSymptomsPlaceholder: string;
  diseaseAnalyzeBtn: string;
  diseaseAnalyzing: string;
  diseaseVisionOutput: string;
  diseaseConfidence: string;
  diseaseObservedSymptoms: string;
  diseaseOrganicRemedies: string;
  diseaseChemicalOption: string;
  diseasePreventiveMeasures: string;
  diseaseDisclaimer: string;

  // Farm Management
  farmBadge: string;
  farmTitle: string;
  farmSubtitle: string;
  farmAddNewBtn: string;
  farmActivePlot: string;
  farmAreaAcres: string;
  farmPlantingDate: string;
  farmSoilType: string;
  farmIrrigationMethod: string;
  farmDeviceSensor: string;
  farmStatusNeedsWater: string;
  farmStatusGood: string;

  // Weather & Alerts
  alertsBadge: string;
  alertsTitle: string;
  alertsSubtitle: string;
  weatherTitle: string;
  weatherHumidity: string;
  weatherRainProb: string;
  weatherWind: string;
  weatherOutlook: string;
  alertsNotifications: string;
  alertsMarkAllRead: string;
  alertsAll: string;
  alertsUnread: string;
  alertsCritical: string;
  alertsNoAlerts: string;

  // Community & Footer
  faqBadge: string;
  faqTitle: string;
  faqSubtitle: string;
  footerTagline: string;
  footerRights: string;

  // Helper & Telemetry Aliases
  quickCrops: string;
  quickIrrigation: string;
  quickFertilizer: string;
  quickDisease: string;
  quickWeather: string;
  aiAssistantHeader: string;
  aiAssistantTitle: string;
  aiAssistantSubtitle: string;
  liveTelemetryTitle: string;
  soilMoistureLabel: string;
  soilTempLabel: string;
  soilPhLabel: string;
  npkNutrientsLabel: string;
  airClimateLabel: string;
  quickActionsHeading: string;
  copiedBtn: string;
  copyBtn: string;
  listenAudioBtn: string;
  aiAnalyzingMsg: string;
  suggestedQuestionsHeading: string;
  sendBtn: string;
  safetyAdvisoryText: string;
  dashboardTitle: string;
  dashboardSubtitle: string;
  soilHealthIndex: string;
  soilHealthDiagnostic: string;
  sensorOverrideTitle: string;
  sensorOverrideSubtitle: string;

  // Analytics
  analyticsTitle: string;
  analyticsSubtitle: string;
  analyticsExportCsv: string;
  analyticsMoistureTab: string;
  analyticsTempTab: string;
  analyticsPhTab: string;
  analyticsNpkTab: string;

  // Hardware Architecture
  hardwareBadge: string;
  hardwareTitle: string;
  hardwareSubtitle: string;
  hardwareTabSpecs: string;
  hardwareTabArch: string;

  // About & Scope
  aboutBadge: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutRealtimeSensing: string;
  aboutWaterSavings: string;
  aboutAgronomyEngine: string;
  aboutEdgeController: string;
  aboutAdvantages: string;
  aboutLimitations: string;
  aboutFutureScope: string;
  aboutSocialImpact: string;
  aboutSocialImpactDesc: string;

  // Community & Contact
  communityBadge: string;
  communityTitle: string;
  communityShareExperience: string;
  communityYourName: string;
  communityRole: string;
  communityRoleFarmer: string;
  communityRoleStudent: string;
  communityRoleAgronomist: string;
  communityRoleResearcher: string;
  communityRoleTech: string;
  communityLocation: string;
  communityRating: string;
  communityComment: string;
  communityCommentPlaceholder: string;
  communitySubmitFeedback: string;
  communitySubmittedNotice: string;
  communityReviewsHeader: string;
  contactSupport: string;
  contactHelpline: string;
  contactLab: string;
  footerTitle: string;
  footerSlogan: string;

  // Farm Management Specific
  farmsBadge: string;
  farmsTitle: string;
  farmsSubtitle: string;
  farmsAddNewBtn: string;
  farmsArea: string;
  farmsAcres: string;
  farmsSoilType: string;
  farmsIrrigation: string;
  farmsSownDate: string;
  farmsClickToLoad: string;
  farmsModalTitle: string;
  farmsPlotName: string;
  farmsCropType: string;
  farmsCropVariety: string;
  farmsEsp32NodeId: string;
  farmsCancel: string;
  farmsSavePlot: string;

  // Problem & Solution (Farmer Centric)
  probSolBadge: string;
  probSolTitle: string;
  probSolSubtitle: string;
  prob1Title: string;
  prob1Desc: string;
  prob2Title: string;
  prob2Desc: string;
  prob3Title: string;
  prob3Desc: string;
  prob4Title: string;
  prob4Desc: string;
  prob5Title: string;
  prob5Desc: string;
  prob6Title: string;
  prob6Desc: string;

  solBadge: string;
  solTitle: string;
  solSubtitle: string;
  solPipelineTitle: string;
  solPipelineSubtitle: string;
  solPipelineLatency: string;
  solStep1Title: string;
  solStep1Sub: string;
  solStep1Desc: string;
  solStep2Title: string;
  solStep2Sub: string;
  solStep2Desc: string;
  solStep3Title: string;
  solStep3Sub: string;
  solStep3Desc: string;
  solStep4Title: string;
  solStep4Sub: string;
  solStep4Desc: string;
  solStep5Title: string;
  solStep5Sub: string;
  solStep5Desc: string;
  solStep6Title: string;
  solStep6Sub: string;
  solStep6Desc: string;
  solStep7Title: string;
  solStep7Sub: string;
  solStep7Desc: string;
}

export const translations: Record<Language, Translations> = {
  mr: {
    // Navigation & General
    brandTitle: 'अ‍ॅग्रीसिस्टीम्स',
    brandSubtitle: 'अचूक शेती पर्यावरण व आयओटी बुद्धिमत्ता',
    langSelectLabel: '🌐 भाषा',
    aiAssistantNav: '🤖 AI शेतकरी सहाय्यक',
    dashboardNav: 'माहिती फलक',
    menuNav: 'मेन्यू',
    closeMenu: 'बंद करा',
    simMode: 'सिम्युलेशन',
    liveMode: 'थेट आयओटी',
    simNotice: 'सिम्युलेशन मोड चालू आहे. खालील स्लाइडर वापरून सेन्सर मूल्ये बदलून पहा!',
    switchToFixed: 'निश्चित हार्डवेअरवर जा',
    streamPaused: 'प्रवाह थांबवला',
    streaming: 'थेट सुरू आहे',
    refreshBtn: 'ताजे करा',

    // Navigation Categories
    navCatCore: 'मुख्य माहिती व AI सल्लागार',
    navCatAnalytics: 'माती विश्लेषण व शेत व्यवस्थापन',
    navCatDocs: 'माहिती व मदत',

    // Nav items
    navDashboard: 'आयओटी माहिती फलक',
    navDashboardDesc: 'थेट मातीचे मापन व हवामान माहिती',
    navChatbot: 'AI शेतकरी सहाय्यक',
    navChatbotDesc: 'शेतीविषयक प्रश्नोत्तरे व तज्ज्ञ मार्गदर्शन',
    navCrops: 'पीक सल्लागार',
    navCropsDesc: 'मातीनुसार योग्य पीक निवड व उत्पादन वाढ',
    navIrrigation: 'स्मार्ट ठिबक सिंचन',
    navIrrigationDesc: 'स्वयंचलित पाणी पंप व व्हॉल्व्ह नियंत्रण',
    navDisease: 'रोग व कीड निदान AI',
    navDiseaseDesc: 'पानांच्या फोटोवरून रोग ओळख व सेंद्रिय उपाय',
    navAnalytics: 'माती विश्लेषण आलेख',
    navAnalyticsDesc: 'गेल्या काही तासांमधील मातीतील बदलांचे आलेख',
    navFarms: 'शेतातील तुकडे (प्लॉट्स)',
    navFarmsDesc: 'विविध शेतांची व पिकांची नोंद',
    navHardware: 'आयओटी सेन्सर माहिती',
    navHardwareDesc: 'ESP32 व माती तपासणी सेन्सरचे कार्य',
    navAlerts: 'हवामान व इशारे',
    navAlertsDesc: 'पावसाचा अंदाज व शेतीचे महत्त्वाचे इशारे',
    navAbout: 'प्रकल्पाविषयी माहिती',
    navAboutDesc: 'उद्दिष्ट, फायदे व भविष्यातील नियोजन',
    navCommunity: 'वारंवार विचारले जाणारे प्रश्न (FAQ)',
    navCommunityDesc: 'शेतकऱ्यांचे प्रश्न व उत्तरे',

    // Hero Section
    heroPill: 'सुपीक माती • योग्य निर्णय • भरघोस उत्पादन',
    heroTitle1: 'आयओटी सेन्सर व AI तंत्रज्ञानाने',
    heroTitleHighlight1: 'अचूक व आधुनिक',
    heroTitleHighlight2: 'स्मार्ट शेती',
    heroSubtitle: 'मातीतील ओलावा, सामू (pH) आणि खतांचे प्रमाण (NPK) थेट मोबाइलवर तपासा. योग्य वेळी पाणी द्या आणि पिकांवरील रोग व कीड व्यवस्थापनासाठी AI चा मोफत सल्ला मिळवा.',
    heroCtaMonitor: 'थेट माती तपासा',
    heroCtaAI: 'AI सहाय्यकास विचारा',
    heroCtaSimToggle: 'डेमो सिम्युलेशन',
    heroStatTelemetry: '२४/७',
    heroStatTelemetryDesc: 'सतत मातीचे मापन',
    heroStatIoT: 'थेट सेन्सर',
    heroStatIoTDesc: 'ESP32 तंत्रज्ञान',
    heroStatAI: 'कृषी AI',
    heroStatAIDesc: 'वैज्ञानिक मार्गदर्शन',
    heroStatSavings: '३०%+',
    heroStatSavingsDesc: 'पाण्याची बचत',
    heroNodeLive: 'ESP32 शेत सेन्सर #०१ • थेट सुरू',
    heroSoilStatus: 'मातीची स्थिती: उत्तम (गुण ८२)',
    heroSoilStatusDesc: 'ओलावा व सामू गहू, सोयाबीन व टोमॅटोसाठी योग्य आहे.',

    // Prominent Chatbot Card on Dashboard
    prominentAITitle: '🤖 AI शेतकरी सहाय्यक',
    prominentAISubtitle: 'तुमच्या शेतीबद्दल काहीही विचारा — खते, कीड, पाणी, हवामान किंवा पीक सल्ला!',
    prominentAICta: '💬 प्रश्न विचारा',
    categoryCrops: '🌱 पिके',
    categoryWater: '💧 पाणी',
    categoryWeather: '🌦️ हवामान',
    categorySoil: '🪴 माती',
    categoryFertilizer: '🌾 खत',
    categoryPest: '🐛 कीड व रोग',
    categoryPlanning: '📈 शेती नियोजन',

    // Dashboard Telemetry
    dashTitle: 'थेट माती व हवामान स्थिती',
    dashSubtitle: 'शेतात बसवलेल्या ESP32 सेन्सरद्वारे थेट मिळालेली खरी माहिती',
    soilHealthTitle: 'माती आरोग्य निर्देशांक (Soil Health)',
    soilHealthStatus: 'मातीची स्थिती',
    soilHealthMoisture: 'ओलावा',
    soilHealthPH: 'सामू (pH)',
    soilHealthThermal: 'तापमान',
    soilHealthNPK: 'खते (NPK)',
    actionableAdvice: 'सल्ला',

    // Sensor Cards
    sensorMoistureTitle: 'मातीतील ओलावा',
    sensorMoistureTarget: 'योग्य प्रमाण: ५५% ते ७०%',
    sensorTempTitle: 'मातीचे तापमान',
    sensorTempTarget: 'मुळांसाठी योग्य: १८°C ते २८°C',
    sensorPHTitle: 'मातीचा सामू (pH)',
    sensorPHTarget: 'योग्य प्रमाण: ६.० ते ७.२',
    sensorNPKTitle: 'खतांचे प्रमाण (NPK)',
    sensorNPKTarget: 'नत्र, स्फुरद व पालाश प्रमाण',
    sensorClimateTitle: 'हवेचे वातावरण व पाऊस',
    sensorClimateTarget: 'पाण्याची टाकी पातळी',

    statusLow: 'कमी',
    statusOptimal: 'योग्य',
    statusHigh: 'जास्त',
    statusAcidic: 'आम्लयुक्त',
    statusAlkaline: 'अल्कधर्मी',
    statusNeutral: 'योग्य / तटस्थ',
    statusNormal: 'सामान्य',
    statusExcellent: 'अत्यंत उत्तम',
    statusHealthy: 'निरोगी व सुपीक',
    statusModerate: 'मध्यम',
    statusDegraded: 'सुधारणेची गरज',

    // Overrides / Sliders
    interactiveOverrides: 'सेन्सर चाचणी स्लाइडर्स',
    interactiveSubtitle: 'स्लाइडर बदलून AI सल्ला तपासा',
    overrideMoisture: 'ओलावा बदला',
    overridePH: 'सामू (pH) बदला',
    overrideTemp: 'तापमान बदला',
    overrideNitrogen: 'नत्र (N) बदला',

    // Chatbot Component
    chatBadge: 'वैज्ञानिक कृषी सल्लागार',
    chatMainTitle: 'AI शेतकरी सहाय्यक',
    chatMainSubtitle: 'माती, पिके, खते, कीड किंवा हवामानाबद्दल कोणताही प्रश्न आपल्या भाषेत विचारा. थेट सेन्सर माहितीनुसार खात्रीशीर सल्ला मिळवा.',
    chatLiveContext: 'थेट सेन्सर माहिती जोडलेली आहे:',
    chatPlaceholder: 'उदा. माझ्या पिकाला पाणी कधी द्यावे? किंवा सोयाबीनवरील किडीवर काय उपाय करावा?',
    chatSendBtn: 'विचारा',
    chatCopied: 'कॉपी झाले',
    chatCopy: 'कॉपी करा',
    chatListen: 'ऐका',
    chatThinking: 'कृषी वैज्ञानिक माहिती तपासत आहे...',
    chatPromptIdeas: 'सुचवलेले प्रश्न:',
    chatDisclaimerTitle: 'महत्त्वाची सूचना:',
    chatDisclaimerText: 'ही माहिती वैज्ञानिक व उपलब्ध अधिकृत स्रोतांवर (ICAR/कृषी विद्यापीठे) आधारित मार्गदर्शन आहे. रासायनिक फवारणीपूर्वी स्थानिक कृषी तज्ज्ञ/KVK यांचा सल्ला घ्या.',
    chatCloseModal: 'खिडकी बंद करा',
    chatQuickTopics: 'मुख्य विषय:',

    // Crop Recommendation
    cropBadge: 'मातीनुसार पीक नियोजन',
    cropTitle: 'स्मार्ट पीक शिफारस',
    cropSubtitle: 'तुमच्या मातीचा प्रकार, सामू आणि हवामानानुसार सर्वाधिक उत्पादन देणारी पिके',
    cropSuitability: 'योग्यता',
    cropSeason: 'हंगाम',
    cropWaterNeed: 'पाण्याची गरज',
    cropGrowthDays: 'कालावधी',
    cropIdealPH: 'योग्य सामू',
    cropIdealTemp: 'योग्य तापमान',
    cropIdealMoisture: 'योग्य ओलावा',
    cropIdealNPK: 'आवश्यक खते (NPK)',
    cropRecCalculateBtn: 'पुन्हा तपासा',
    cropWhySuitable: 'हे पीक का योग्य आहे?',
    cropFilterSeason: 'हंगाम निवडा',
    cropFilterAll: 'सर्व पिके',
    cropFilterKharif: 'खरीप हंगाम',
    cropFilterRabi: 'रब्बी हंगाम',

    // Smart Irrigation
    irrigationBadge: 'पाणी बचत व स्वयंचलित नियंत्रण',
    irrigationTitle: 'स्मार्ट ठिबक सिंचन नियंत्रण',
    irrigationSubtitle: 'मातीतील ओलावा कमी होताच पाणी चालू करा, पाऊस असल्यास आपोआप थांबवा.',
    irrigationValveNode: 'सिंचन व्हॉल्व्ह',
    irrigationPumpControl: 'पाण्याचा पंप नियंत्रण',
    irrigationAutoOn: 'ऑटोमॅटिक चालू',
    irrigationManual: 'मॅन्युअल मोड',
    irrigationCurrentMoisture: 'सध्याचा मातीतील ओलावा',
    irrigationTargetZone: 'लक्ष्य ओलावा: ५५% ते ७०%',
    irrigationPumpOnBtn: 'पंप चालू करा',
    irrigationPumpOffBtn: 'पंप बंद करा',
    irrigationStatusActive: 'ठिबक सिंचन सुरू आहे 💧',
    irrigationStatusIdle: 'पंप बंद आहे / विश्रांती',
    irrigationLogicTitle: 'स्वयंचलित निर्णय प्रक्रिया',
    irrigationStep1: '१. मातीतील ओलावा मोजणे',
    irrigationStep2: '२. ओलावा ५५% पेक्षा कमी आहे का?',
    irrigationStep3: '३. पाऊस सेन्सर व अंदाज तपासणे',
    irrigationStep4: '४. अंतिम निर्णय',
    irrigationTriggerNeeded: 'होय (पाण्याची गरज आहे)',
    irrigationSufficient: 'नाही (पुरेसा ओलावा आहे)',
    irrigationActionOpen: 'पाणी व्हॉल्व्ह उघडा / सिंचन करा',
    irrigationActionHold: 'पंप बंद ठेवा / वाट पाहा',
    irrigationSafetyNotice: '⚡ सुरक्षा: मातीतील ओलावा ६८% पोहोचताच पंप आपोआप बंद केला जातो.',

    // Disease Detection
    diseaseBadge: 'कॅमेरा व AI द्वारे रोग निदान',
    diseaseTitle: 'पिकांवरील रोग व कीड ओळख',
    diseaseSubtitle: 'रोगाने बाधित पानाच्या भागाचा फोटो अपलोड करा आणि त्वरित सेंद्रिय व सुरक्षित उपाय मिळवा.',
    diseaseUploadTitle: 'पानाचा फोटो अपलोड करा किंवा नमुना निवडा',
    diseaseClickOrDrag: 'येथे पानाचा फोटो अपलोड करा किंवा कॅमेऱ्याने काढा',
    diseaseFileLimit: 'PNG, JPG ५MB पर्यंत',
    diseaseSelectDemo: 'किंवा नमुना निवडा:',
    diseaseDescribeSymptoms: 'पानावरील लक्षणे सांगा (ऐच्छिक):',
    diseaseSymptomsPlaceholder: 'उदा. खालची पाने पिवळी पडली आहेत आणि काळे डाग आहेत',
    diseaseAnalyzeBtn: 'रोग निदान करा',
    diseaseAnalyzing: 'लक्षणे तपासत आहे...',
    diseaseVisionOutput: 'AI रोग निदान निष्कर्ष',
    diseaseConfidence: 'अचूकता खात्री:',
    diseaseObservedSymptoms: 'दिसून आलेली लक्षणे:',
    diseaseOrganicRemedies: 'सेंद्रिय व जैविक उपाय (प्राधान्य):',
    diseaseChemicalOption: 'रासायनिक उपाय (तीव्र प्रादुर्भाव असल्यास):',
    diseasePreventiveMeasures: 'भविष्यातील प्रतिबंधात्मक काळजी:',
    diseaseDisclaimer: 'टीप: रासायनिक फवारणी करताना लेबलवरील डोस काटेकोरपणे पाळा. गंभीर समस्येसाठी जवळच्या कृषी विज्ञान केंद्रात (KVK) संपर्क साधा.',

    // Farm Management
    farmBadge: 'शेत व प्लॉट व्यवस्थापन',
    farmTitle: 'तुमचे शेत व पिकांचे तुकडे',
    farmSubtitle: 'एकाच ठिकाणी सर्व शेतांचे क्षेत्रफळ, लागवड तारीख व सेन्सर जोडणी पहा.',
    farmAddNewBtn: '+ नवीन शेत जोडा',
    farmActivePlot: 'निवडलेले शेत',
    farmAreaAcres: 'क्षेत्रफळ',
    farmPlantingDate: 'लागवड तारीख',
    farmSoilType: 'मातीचा प्रकार',
    farmIrrigationMethod: 'सिंचन पद्धत',
    farmDeviceSensor: 'सेन्सर आयडी',
    farmStatusNeedsWater: 'पाण्याची गरज',
    farmStatusGood: 'निरोगी व योग्य',

    // Weather & Alerts
    alertsBadge: 'इशारे व हवामान अंदाज',
    alertsTitle: 'हवामान अंदाज व शेती इशारे',
    alertsSubtitle: 'स्थानिक हवामानाचा अंदाज व मातीतील बदलांचे तातडीचे इशारे.',
    weatherTitle: 'स्थानिक शेत हवामान',
    weatherHumidity: 'हवेतील आर्द्रता',
    weatherRainProb: 'पावसाची शक्यता',
    weatherWind: 'वाऱ्याचा वेग',
    weatherOutlook: 'पुढील ३ दिवसांचा अंदाज:',
    alertsNotifications: 'शेतातील सूचना व इशारे',
    alertsMarkAllRead: 'सर्व वाचले म्हणून नोंदवा',
    alertsAll: 'सर्व',
    alertsUnread: 'न वाचलेले',
    alertsCritical: 'तातडीचे',
    alertsNoAlerts: 'सध्या कोणताही तातडीचा इशारा नाही.',

    // Community & Footer
    faqBadge: 'मदत व माहिती',
    faqTitle: 'शेतकऱ्यांचे नेहमीचे प्रश्न',
    faqSubtitle: 'अ‍ॅग्रीसिस्टीम्स कसे काम करते व याचा वापर कसा करावा?',
    footerTagline: 'भारतीय शेतकऱ्यांसाठी प्रगत आयओटी व कृषी बुद्धिमत्ता मंच',
    footerRights: 'सर्व हक्क राखीव',

    // Helper & Telemetry Aliases
    quickCrops: 'पीक निवड व वाण',
    quickIrrigation: 'पाणी व ठिबक सिंचन',
    quickFertilizer: 'खत व पोषण व्यवस्थापन',
    quickDisease: 'रोग व कीड नियंत्रण',
    quickWeather: 'हवामान व पाऊस अंदाज',
    aiAssistantHeader: 'कृषी AI शेतकरी सहाय्यक',
    aiAssistantTitle: 'तुमच्या शेतासाठी २४/७ कृषी सल्लागार',
    aiAssistantSubtitle: 'थेट माती सेन्सर, पिकांचे आरोग्य, पाणी आणि खतांच्या व्यवस्थापनाविषयी मराठीत मोफत व विश्वासू सल्ला मिळवा.',
    liveTelemetryTitle: 'थेट सेन्सर आकडेवारी (IoT Telemetry)',
    soilMoistureLabel: 'मातीतील ओलावा',
    soilTempLabel: 'मातीचे तापमान',
    soilPhLabel: 'मातीचा सामू (pH)',
    npkNutrientsLabel: 'खतांचे प्रमाण (NPK)',
    airClimateLabel: 'हवामान व पाऊस',
    quickActionsHeading: 'शेतकऱ्यांचे महत्त्वाचे विषय',
    copiedBtn: 'नोंद कॉपी झाली!',
    copyBtn: 'कॉपी करा',
    listenAudioBtn: 'आवाज ऐका',
    aiAnalyzingMsg: 'AI माहितीचे विश्लेषण करत आहे...',
    suggestedQuestionsHeading: 'सुचवलेले प्रश्न',
    sendBtn: 'विचारा',
    safetyAdvisoryText: 'ही AI प्रणाली सेन्सर माहिती व कृषी विज्ञान मार्गदर्शिकेवर आधारित सल्ला देते. औषधे फवारणीपूर्वी स्थानिक कृषी केंद्र किंवा कृषी तज्ज्ञांचा सल्ला घ्यावा.',
    dashboardTitle: 'थेट माती व शेत पर्यावरण डॅशबोर्ड',
    dashboardSubtitle: 'ESP32 गेटवे आणि कॅपेसिटिव्ह सेन्सर्सद्वारे शेतातील थेट निरीक्षण.',
    soilHealthIndex: 'माती आरोग्य निर्देशांक',
    soilHealthDiagnostic: 'माती गुणवत्ता व सुपीकता तपासणी',
    sensorOverrideTitle: 'सेन्सर चाचणी स्लाइडर्स',
    sensorOverrideSubtitle: 'AI सल्ला तपासण्यासाठी स्लाइडर बदलून पहा',

    // Analytics
    analyticsTitle: 'माती सेन्सर विश्लेषण व आलेख',
    analyticsSubtitle: 'मातीतील ओलावा, सामू, तापमान आणि खतांच्या प्रमाणाचा ऐतिहासिक आलेख.',
    analyticsExportCsv: 'माहिती डाउनलोड करा (CSV)',
    analyticsMoistureTab: 'मातीतील ओलावा',
    analyticsTempTab: 'तापमान',
    analyticsPhTab: 'सामू (pH)',
    analyticsNpkTab: 'खतांचे प्रमाण (NPK)',

    // Hardware Architecture
    hardwareBadge: 'आयओटी हार्डवेअर व रचना',
    hardwareTitle: 'प्रणाली रचना व सेन्सर तपशील',
    hardwareSubtitle: 'शेतात बसवलेले सेन्सर्स आणि कंट्रोलर कसे काम करतात.',
    hardwareTabSpecs: 'हार्डवेअर सेन्सर्स',
    hardwareTabArch: '६-स्तरीय रचना',

    // About & Scope
    aboutBadge: 'प्रकल्पाविषयी माहिती',
    aboutTitle: 'अचूक शेतीसाठी स्मार्ट तंत्रज्ञान',
    aboutDescription: 'भारतीय शेतकऱ्यांना आधुनिक सेन्सर्स आणि कृषी AI च्या मदतीने उत्पादन वाढवण्यासाठी आणि पाण्याची बचत करण्यासाठी मार्गदर्शन करणे हा या प्रकल्पाचा मुख्य उद्देश आहे.',
    aboutRealtimeSensing: 'थेट सेन्सर मापन',
    aboutWaterSavings: 'पाण्याची ३०-४०% बचत',
    aboutAgronomyEngine: 'AI कृषी सल्लागार',
    aboutEdgeController: 'स्वयंचलित नियंत्रण',
    aboutAdvantages: 'प्रकल्पाचे मुख्य फायदे',
    aboutLimitations: 'सध्याच्या मर्यादा',
    aboutFutureScope: 'भविष्यातील नियोजन',
    aboutSocialImpact: 'सामाजिक व शेतकरी परिणाम',
    aboutSocialImpactDesc: 'पारंपारिक शेतीला डिजिटल शेतीत बदलून शेतकऱ्यांचा उत्पादन खर्च कमी करणे आणि नफा वाढवणे.',

    // Community & Contact
    communityBadge: 'शेतकरी अभिप्राय व प्रश्नोत्तरे',
    communityTitle: 'शेतकरी बांधवांचे अनुभव व प्रश्न',
    communityShareExperience: 'तुमचा शेतातील अनुभव सांगा',
    communityYourName: 'तुमचे नाव',
    communityRole: 'भूमिका / व्यवसाय',
    communityRoleFarmer: 'शेतकरी',
    communityRoleStudent: 'विद्यार्थी',
    communityRoleAgronomist: 'कृषी तज्ज्ञ',
    communityRoleResearcher: 'संशोधक',
    communityRoleTech: 'तंत्रज्ञान उत्साही',
    communityLocation: 'गाव / जिल्हा',
    communityRating: 'ॲपचा दर्जा (स्टार रेटिंग)',
    communityComment: 'तुमचा अभिप्राय',
    communityCommentPlaceholder: 'हे ॲप तुमच्या शेतीसाठी कसे उपयुक्त ठरले?',
    communitySubmitFeedback: 'अभिप्राय पाठवा',
    communitySubmittedNotice: 'धन्यवाद! तुमचा अभिप्राय नोंदवला गेला आहे.',
    communityReviewsHeader: 'शेतकऱ्यांचे अभिप्राय:',
    contactSupport: 'प्रकल्प संपर्क व मदत',
    contactHelpline: 'किसान हेल्पलाइन',
    contactLab: 'डिजिटल कृषी संशोधन केंद्र',
    footerTitle: 'स्मार्ट शेती आयओटी व AI मंच',
    footerSlogan: '"निरोगी माती • अचूक निर्णय • उत्तम उत्पादन"',

    // Farm Management Specific
    farmsBadge: 'शेत व्यवस्थापन',
    farmsTitle: 'शेत व पिकांचे व्यवस्थापन',
    farmsSubtitle: 'तुमच्या विविध शेतांचे भूखंड, पिके आणि सेन्सरचे व्यवस्थापन करा.',
    farmsAddNewBtn: '+ नवीन शेत जोडा',
    farmsArea: 'क्षेत्रफळ',
    farmsAcres: 'एकर',
    farmsSoilType: 'मातीचा प्रकार',
    farmsIrrigation: 'सिंचन पद्धत',
    farmsSownDate: 'पेरणी दिनांक',
    farmsClickToLoad: 'या शेताचा डेटा लोड करण्यासाठी क्लिक करा',
    farmsModalTitle: 'नवीन शेत भूखंड जोडा',
    farmsPlotName: 'शेताचे / प्लॉटचे नाव',
    farmsCropType: 'पिकाचा प्रकार',
    farmsCropVariety: 'पिकाचे वाण',
    farmsEsp32NodeId: 'ESP32 सेन्सर आयडी',
    farmsCancel: 'रद्द करा',
    farmsSavePlot: 'प्लॉट सेव्ह करा',

    // Problem & Solution (Farmer Centric)
    probSolBadge: 'सध्याच्या शेतीतील अडचणी व उपाय',
    probSolTitle: 'शेतीतील प्रमुख समस्या व आधुनिक तोडगा',
    probSolSubtitle: 'अंदाजपंचावर शेती करण्याऐवजी थेट मातीची स्थिती समजून खत व पाण्याचा योग्य वापर करा.',
    prob1Title: 'मातीची अचूक माहिती नसणे',
    prob1Desc: 'माती परीक्षण वेळेवर न झाल्यामुळे जमिनीत नेमका किती ओलावा व खत आहे हे समजत नाही.',
    prob2Title: 'पाण्याचा अवाजवी वापर',
    prob2Desc: 'वेळ ठरवून पाणी दिल्याने पाणी वाया जाते किंवा पिकांच्या मुळांना इजा होते.',
    prob3Title: 'खतांचा चुकीचा किंवा जादा वापर',
    prob3Desc: 'गरज नसताना रासायनिक खते टाकल्याने जमिनीचा कस कमी होतो व खर्च वाढतो.',
    prob4Title: 'अयोग्य पिकांची निवड',
    prob4Desc: 'जमीन व हवामानाला अनुकूल नसलेले पीक लावल्याने अपेक्षित उत्पादन मिळत नाही.',
    prob5Title: 'पिकांवरील रोग उशिरा समजणे',
    prob5Desc: 'पानांवर कीड किंवा बुरशीचा प्रादुर्भाव वेळेत न ओळखल्यास संपूर्ण पीक धोक्यात येते.',
    prob6Title: 'बदलत्या हवामानाचा फटका',
    prob6Desc: 'अचानक पाऊस किंवा तापमानातील बदलामुळे पिकांचे मोठे नुकसान होते.',

    solBadge: 'स्मार्ट व अचूक शेती उपाय',
    solTitle: 'सेन्सर + कृषी AI चा सोपा संगम',
    solSubtitle: 'शेतात लावलेले सेन्सर थेट तुमच्या मोबाईलवर माहिती देतात आणि AI तुम्हाला योग्य सल्ला देतो.',
    solPipelineTitle: 'शेतापासून मोबाईलपर्यंत ४ सोप्या पायऱ्या',
    solPipelineSubtitle: 'प्रत्येक पायरी कशी कार्य करते ते समजून घेण्यासाठी खाली टॅप करा',
    solPipelineLatency: 'अचूक आणि तत्काळ',
    solStep1Title: '१. शेतातील माती',
    solStep1Sub: 'पिकांचे मूळ वातावरण',
    solStep1Desc: 'काळ्या किंवा कसदार मातीमध्ये मुळांना आवश्यक ओलावा आणि पोषण मिळणे आवश्यक असते.',
    solStep2Title: '२. माती तपासणी सेन्सर',
    solStep2Sub: 'ओलावा, सामू (pH) व NPK',
    solStep2Desc: 'मातीमध्ये लावलेले सेन्सर ओलावा %, आम्ल-अल्क (pH) आणि खतांची पातळी सतत मोजतात.',
    solStep3Title: '३. वायरलेस सेन्सर डिव्हाइस',
    solStep3Sub: 'थेट डेटा संकलन',
    solStep3Desc: 'सेन्सरने मोजलेली आकडेवारी त्वरित सुरक्षित डिजिटल स्वरूपात रूपांतरित केली जाते.',
    solStep4Title: '४. मोबाईल नेटवर्क सिंक',
    solStep4Sub: 'इंटरनेटवरून थेट जोडणी',
    solStep4Desc: 'शेतातील डेटा सेकंदाच्या आत थेट सर्व्हरवर आणि तुमच्या फोनवर पोहोचतो.',
    solStep5Title: '५. कृषी AI सल्लागार',
    solStep5Sub: 'स्मार्ट निर्णय प्रणाली',
    solStep5Desc: 'मातीतील ओलावा, हवामान आणि पिकांची गरज तपासून AI योग्य सल्ले तयार करतो.',
    solStep6Title: '६. शेतकरी डॅशबोर्ड',
    solStep6Sub: 'मोबाईलवर सोपे नियंत्रण',
    solStep6Desc: 'मोबाईल स्क्रीनवर मातीचे आकडे, इशारे आणि पाण्याची मोटर सुरू/बंद करण्याचे बटण दिसते.',
    solStep7Title: '७. सुखी व समृद्ध शेतकरी',
    solStep7Sub: 'नफा व भरघोस उत्पादन',
    solStep7Desc: 'योग्य वेळी पाणी आणि संतुलित खते देऊन शेतकरी पाण्याचा व पैशांचा खर्च वाचवतो.',
  },

  hi: {
    // Navigation & General
    brandTitle: 'एग्रीसिस्टम्स',
    brandSubtitle: 'सटीक कृषि पर्यावरण एवं IoT बुद्धिमत्ता',
    langSelectLabel: '🌐 भाषा',
    aiAssistantNav: '🤖 AI किसान सहायक',
    dashboardNav: 'डैशबोर्ड',
    menuNav: 'मेनू',
    closeMenu: 'बंद करें',
    simMode: 'सिम्युलेशन',
    liveMode: 'लाइव IoT',
    simNotice: 'सिम्युलेशन मोड सक्रिय है। नीचे दिए गए स्लाइडर्स से सेंसर मान बदलकर देखें!',
    switchToFixed: 'फिक्स्ड हार्डवेयर पर जाएं',
    streamPaused: 'प्रवाह रुका हुआ',
    streaming: 'लाइव चालू है',
    refreshBtn: 'ताज़ा करें',

    // Navigation Categories
    navCatCore: 'मुख्य टेलीमेट्री एवं AI सहायक',
    navCatAnalytics: 'मृदा विश्लेषण एवं फार्म प्रबंधन',
    navCatDocs: 'दस्तावेज़ एवं सहायता',

    // Nav items
    navDashboard: 'IoT डैशबोर्ड',
    navDashboardDesc: 'रीयल-टाइम मृदा व मौसम रीडिंग',
    navChatbot: 'AI किसान सहायक',
    navChatbotDesc: 'कृषि प्रश्नोत्तरी एवं सटीक सलाह',
    navCrops: 'फसल सलाहकार',
    navCropsDesc: 'मिट्टी अनुसार सही फसल चुनाव एवं पैदावार',
    navIrrigation: 'स्मार्ट ड्रिप सिंचाई',
    navIrrigationDesc: 'ऑटोमैटिक मोटर पंप व वाल्व नियंत्रण',
    navDisease: 'रोग व कीट निदान AI',
    navDiseaseDesc: 'पत्तियों की फोटो से रोग पहचान व जैविक उपचार',
    navAnalytics: 'मृदा विश्लेषण ग्राफ',
    navAnalyticsDesc: 'पिछले घंटों के पोषक तत्व व नमी ग्राफ',
    navFarms: 'खेत के भूखंड (प्लॉट्स)',
    navFarmsDesc: 'विभिन्न खेतों व फसलों का प्रबंधन',
    navHardware: 'IoT हार्डवेयर विवरण',
    navHardwareDesc: 'ESP32 व मृदा सेंसर की कार्यप्रणाली',
    navAlerts: 'मौसम एवं चेतावनियां',
    navAlertsDesc: 'बारिश का पूर्वानुमान एवं खेत अलर्ट',
    navAbout: 'प्रोजेक्ट के बारे में',
    navAboutDesc: 'उद्देश्य, लाभ एवं भविष्य की योजना',
    navCommunity: 'अक्सर पूछे जाने वाले सवाल (FAQ)',
    navCommunityDesc: 'किसानों के सवाल एवं उत्तर',

    // Hero Section
    heroPill: 'उर्वरक मिट्टी • सही निर्णय • भरपूर पैदावार',
    heroTitle1: 'IoT सेंसर और AI तकनीक से',
    heroTitleHighlight1: 'सटीक और आधुनिक',
    heroTitleHighlight2: 'स्मार्ट खेती',
    heroSubtitle: 'मिट्टी की नमी, पीएच (pH) और उर्वरक मात्रा (NPK) सीधे मोबाइल पर देखें। सही समय पर सिंचाई करें और फसल रोगों पर वैज्ञानिक AI सलाह मुफ्त पाएं।',
    heroCtaMonitor: 'लाइव मिट्टी जांचें',
    heroCtaAI: 'AI सहायक से पूछें',
    heroCtaSimToggle: 'डेमो सिम्युलेशन',
    heroStatTelemetry: '२४/७',
    heroStatTelemetryDesc: 'सतत मृदा निगरानी',
    heroStatIoT: 'लाइव सेंसर',
    heroStatIoTDesc: 'ESP32 तकनीक',
    heroStatAI: 'कृषि AI',
    heroStatAIDesc: 'वैज्ञानिक मार्गदर्शन',
    heroStatSavings: '३०%+',
    heroStatSavingsDesc: 'पानी की बचत',
    heroNodeLive: 'ESP32 फार्म नोड #०१ • लाइव सक्रिय',
    heroSoilStatus: 'मृदा स्थिति: उत्तम (अंक ८२)',
    heroSoilStatusDesc: 'नमी व पीएच गेहूं, सोयाबीन और टमाटर के लिए अनुकूल है।',

    // Prominent Chatbot Card on Dashboard
    prominentAITitle: '🤖 AI किसान सहायक',
    prominentAISubtitle: 'अपनी खेती के बारे में कुछ भी पूछें — खाद, कीट, पानी, मौसम या फसल सलाह!',
    prominentAICta: '💬 प्रश्न पूछें',
    categoryCrops: '🌱 फसलें',
    categoryWater: '💧 पानी',
    categoryWeather: '🌦️ मौसम',
    categorySoil: '🪴 मिट्टी',
    categoryFertilizer: '🌾 खाद',
    categoryPest: '🐛 कीट व रोग',
    categoryPlanning: '📈 कृषि योजना',

    // Dashboard Telemetry
    dashTitle: 'लाइव मृदा एवं मौसम स्थिति',
    dashSubtitle: 'खेत में लगे ESP32 सेंसर द्वारा सीधे प्राप्त वास्तविक डेटा',
    soilHealthTitle: 'मृदा स्वास्थ्य सूचकांक (Soil Health)',
    soilHealthStatus: 'मृदा स्थिति',
    soilHealthMoisture: 'नमी',
    soilHealthPH: 'पीएच (pH)',
    soilHealthThermal: 'तापमान',
    soilHealthNPK: 'उर्वरक (NPK)',
    actionableAdvice: 'सुझाव',

    // Sensor Cards
    sensorMoistureTitle: 'मिट्टी में नमी',
    sensorMoistureTarget: 'उचित स्तर: ५५% से ७०%',
    sensorTempTitle: 'मिट्टी का तापमान',
    sensorTempTarget: 'जड़ों के लिए अनुकूल: १८°C से २८°C',
    sensorPHTitle: 'मिट्टी का पीएच (pH)',
    sensorPHTarget: 'उचित स्तर: ६.० से ७.२',
    sensorNPKTitle: 'खाद पोषक तत्व (NPK)',
    sensorNPKTarget: 'नाइट्रोजन, फास्फोरस, पोटाश मात्रा',
    sensorClimateTitle: 'हवा का मौसम व बारिश',
    sensorClimateTarget: 'जल स्तर क्षमता',

    statusLow: 'कम',
    statusOptimal: 'उचित',
    statusHigh: 'अधिक',
    statusAcidic: 'अम्लीय',
    statusAlkaline: 'क्षारीय',
    statusNeutral: 'उचित / सामान्य',
    statusNormal: 'सामान्य',
    statusExcellent: 'अत्यंत उत्तम',
    statusHealthy: 'स्वस्थ व उपजाऊ',
    statusModerate: 'मध्यम',
    statusDegraded: 'सुधार योग्य',

    // Overrides / Sliders
    interactiveOverrides: 'सेंसर परीक्षण स्लाइडर्स',
    interactiveSubtitle: 'स्लाइडर बदलकर AI की प्रतिक्रिया जांचें',
    overrideMoisture: 'नमी बदलें',
    overridePH: 'पीएच (pH) बदलें',
    overrideTemp: 'तापमान बदलें',
    overrideNitrogen: 'नाइट्रोजन (N) बदलें',

    // Chatbot Component
    chatBadge: 'वैज्ञानिक कृषि सलाहकार',
    chatMainTitle: 'AI किसान सहायक',
    chatMainSubtitle: 'मिट्टी, फसलों, खाद, कीट या मौसम के बारे में कोई भी प्रश्न अपनी भाषा में पूछें। लाइव सेंसर डेटा अनुसार प्रामाणिक सलाह पाएं।',
    chatLiveContext: 'लाइव सेंसर डेटा जुड़ा हुआ है:',
    chatPlaceholder: 'उदा. मेरी फसल में पानी कब देना चाहिए? या कपास में कीट नियंत्रण कैसे करें?',
    chatSendBtn: 'पूछें',
    chatCopied: 'कॉपी हो गया',
    chatCopy: 'कॉपी करें',
    chatListen: 'सुनें',
    chatThinking: 'कृषि वैज्ञानिक डेटा जांच रहा है...',
    chatPromptIdeas: 'सुझाए गए प्रश्न:',
    chatDisclaimerTitle: 'महत्वपूर्ण सूचना:',
    chatDisclaimerText: 'यह जानकारी वैज्ञानिक एवं उपलब्ध आधिकारिक स्रोतों (ICAR/कृषि विश्वविद्यालय) पर आधारित मार्गदर्शन है। रासायनिक छिड़काव से पहले स्थानीय कृषि विशेषज्ञ/KVK से सलाह लें।',
    chatCloseModal: 'खिड़की बंद करें',
    chatQuickTopics: 'मुख्य विषय:',

    // Crop Recommendation
    cropBadge: 'मिट्टी अनुसार फसल योजना',
    cropTitle: 'स्मार्ट फसल अनुशंसा',
    cropSubtitle: 'आपकी मिट्टी के प्रकार, पीएच और मौसम के अनुसार सर्वाधिक उत्पादन देने वाली फसलें',
    cropSuitability: 'अनुकूलता',
    cropSeason: 'मौसम',
    cropWaterNeed: 'पानी की आवश्यकता',
    cropGrowthDays: 'अवधि',
    cropIdealPH: 'उचित पीएच',
    cropIdealTemp: 'उचित तापमान',
    cropIdealMoisture: 'उचित नमी',
    cropIdealNPK: 'आवश्यक उर्वरक (NPK)',
    cropRecCalculateBtn: 'पुनः गणना करें',
    cropWhySuitable: 'यह फसल क्यों उपयुक्त है?',
    cropFilterSeason: 'मौसम चुनें',
    cropFilterAll: 'सभी फसलें',
    cropFilterKharif: 'खरीफ मौसम',
    cropFilterRabi: 'रबी मौसम',

    // Smart Irrigation
    irrigationBadge: 'जल संरक्षण एवं ऑटोमेशन',
    irrigationTitle: 'स्मार्ट ड्रिप सिंचाई नियंत्रण',
    irrigationSubtitle: 'मिट्टी में नमी कम होते ही मोटर चालू करें, बारिश होने पर स्वतः रोकें।',
    irrigationValveNode: 'सिंचाई वाल्व',
    irrigationPumpControl: 'वाटर पंप नियंत्रण',
    irrigationAutoOn: 'ऑटोमैटिक चालू',
    irrigationManual: 'मैनुअल मोड',
    irrigationCurrentMoisture: 'वर्तमान मिट्टी की नमी',
    irrigationTargetZone: 'लक्ष्य नमी: ५५% से ७०%',
    irrigationPumpOnBtn: 'पंप चालू करें',
    irrigationPumpOffBtn: 'पंप बंद करें',
    irrigationStatusActive: 'ड्रिप सिंचाई चालू है 💧',
    irrigationStatusIdle: 'पंप बंद है / विश्राम',
    irrigationLogicTitle: 'स्वचालित निर्णय प्रक्रिया',
    irrigationStep1: '१. मिट्टी की नमी मापना',
    irrigationStep2: '२. क्या नमी ५५% से कम है?',
    irrigationStep3: '३. बारिश सेंसर व मौसम की जांच',
    irrigationStep4: '४. अंतिम निर्णय',
    irrigationTriggerNeeded: 'हाँ (पानी की आवश्यकता है)',
    irrigationSufficient: 'नहीं (पर्याप्त नमी मौजूद है)',
    irrigationActionOpen: 'वाल्व खोलें / सिंचाई करें',
    irrigationActionHold: 'पंप बंद रखें / प्रतीक्षा करें',
    irrigationSafetyNotice: '⚡ सुरक्षा: मिट्टी की नमी ६८% पहुंचते ही पंप स्वतः बंद हो जाता है।',

    // Disease Detection
    diseaseBadge: 'कैमरा व AI द्वारा रोग निदान',
    diseaseTitle: 'फसल रोग व कीट पहचान',
    diseaseSubtitle: 'रोगग्रस्त पत्ती का फोटो अपलोड करें और तुरंत जैविक व सुरक्षित उपचार प्राप्त करें।',
    diseaseUploadTitle: 'पत्ती का फोटो अपलोड करें या नमूना चुनें',
    diseaseClickOrDrag: 'यहाँ पत्ती का फोटो डालें या कैमरे से खींचें',
    diseaseFileLimit: 'PNG, JPG ५MB तक',
    diseaseSelectDemo: 'या नमूना चुनें:',
    diseaseDescribeSymptoms: 'पत्ती के लक्षण बताएं (वैकल्पिक):',
    diseaseSymptomsPlaceholder: 'उदा. निचली पत्तियां पीली पड़ रही हैं और काले धब्बे हैं',
    diseaseAnalyzeBtn: 'रोग जांचें',
    diseaseAnalyzing: 'लक्षणों का विश्लेषण जारी है...',
    diseaseVisionOutput: 'AI रोग पहचान परिणाम',
    diseaseConfidence: 'सटीकता विश्वास:',
    diseaseObservedSymptoms: 'दिखाई दिए लक्षण:',
    diseaseOrganicRemedies: 'जैविक व सुरक्षित उपचार (प्राथमिक):',
    diseaseChemicalOption: 'रासायनिक विकल्प (गंभीर स्थिति में):',
    diseasePreventiveMeasures: 'भविष्य हेतु रोकथाम के उपाय:',
    diseaseDisclaimer: 'नोट: रासायनिक छिड़काव में उत्पाद लेबल के अनुसार सटीक खुराक का पालन करें। गंभीर समस्या में नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',

    // Farm Management
    farmBadge: 'खेत एवं प्लॉट प्रबंधन',
    farmTitle: 'आपके खेत और फसलों के भूखंड',
    farmSubtitle: 'एक ही स्थान पर सभी खेतों का क्षेत्रफल, बुवाई तिथि व सेंसर कनेक्शन देखें।',
    farmAddNewBtn: '+ नया खेत जोड़ें',
    farmActivePlot: 'चयनित खेत',
    farmAreaAcres: 'क्षेत्रफल',
    farmPlantingDate: 'बुवाई तिथि',
    farmSoilType: 'मिट्टी का प्रकार',
    farmIrrigationMethod: 'सिंचाई विधि',
    farmDeviceSensor: 'सेंसर आईडी',
    farmStatusNeedsWater: 'पानी की आवश्यकता',
    farmStatusGood: 'स्वस्थ व उचित',

    // Weather & Alerts
    alertsBadge: 'चेतावनियां एवं मौसम पूर्वानुमान',
    alertsTitle: 'मौसम पूर्वानुमान व खेत अलर्ट',
    alertsSubtitle: 'स्थानीय मौसम की सटीक जानकारी और खेत की तुरंत चेतावनियां।',
    weatherTitle: 'स्थानीय खेत का मौसम',
    weatherHumidity: 'वायु में नमी',
    weatherRainProb: 'बारिश की संभावना',
    weatherWind: 'हवा की गति',
    weatherOutlook: 'आगामी ३ दिनों का पूर्वानुमान:',
    alertsNotifications: 'खेत की चेतावनियां व सूचनाएं',
    alertsMarkAllRead: 'सभी पढ़ा हुआ मार्क करें',
    alertsAll: 'सभी',
    alertsUnread: 'अपठित',
    alertsCritical: 'अति आवश्यक',
    alertsNoAlerts: 'वर्तमान में कोई गंभीर चेतावनी नहीं है।',

    // Community & Footer
    faqBadge: 'सहायता एवं जानकारी',
    faqTitle: 'किसानों के अक्सर पूछे जाने वाले सवाल',
    faqSubtitle: 'एग्रीसिस्टम्स कैसे काम करता है और इसका उपयोग कैसे करें?',
    footerTagline: 'भारतीय किसानों के लिए आधुनिक IoT व कृषि बुद्धिमत्ता मंच',
    footerRights: 'सर्वाधिकार सुरक्षित',

    // Helper & Telemetry Aliases
    quickCrops: 'फसल चयन व किस्में',
    quickIrrigation: 'सिंचाई व ड्रिप नियंत्रण',
    quickFertilizer: 'उर्वरक व पोषण प्रबंधन',
    quickDisease: 'रोग व कीट नियंत्रण',
    quickWeather: 'मौसम व वर्षा पूर्वानुमान',
    aiAssistantHeader: 'कृषि AI किसान सहायक',
    aiAssistantTitle: 'आपके खेत के लिए २४/७ कृषि सलाहकार',
    aiAssistantSubtitle: 'मिट्टी की नमी, pH, फसल स्वास्थ्य, सिंचाई और उर्वरकों पर सटीक व निःशुल्क सलाह प्राप्त करें।',
    liveTelemetryTitle: 'लाइव सेंसर डेटा (IoT Telemetry)',
    soilMoistureLabel: 'मिट्टी की नमी',
    soilTempLabel: 'मिट्टी का तापमान',
    soilPhLabel: 'मिट्टी का pH',
    npkNutrientsLabel: 'पोषक तत्व (NPK)',
    airClimateLabel: 'मौसम एवं वर्षा',
    quickActionsHeading: 'किसानों के मुख्य विषय',
    copiedBtn: 'कॉपी हो गया!',
    copyBtn: 'कॉपी करें',
    listenAudioBtn: 'आवाज सुनें',
    aiAnalyzingMsg: 'AI विश्लेषण कर रहा है...',
    suggestedQuestionsHeading: 'सुझाए गए प्रश्न',
    sendBtn: 'पूछें',
    safetyAdvisoryText: 'यह AI प्रणाली सेंसर डेटा व कृषि विज्ञान पर आधारित सलाह प्रदान करती है। कीटनाशक प्रयोग से पहले कृषि विशेषज्ञ की सलाह लें।',
    dashboardTitle: 'लाइव मिट्टी एवं पर्यावरण डैशबोर्ड',
    dashboardSubtitle: 'ESP32 गेटवे और कैपेसिटिव सेंसर द्वारा खेत की लाइव निगरानी।',
    soilHealthIndex: 'मृदा स्वास्थ्य सूचकांक',
    soilHealthDiagnostic: 'मिट्टी गुणवत्ता व उर्वरता जांच',
    sensorOverrideTitle: 'सेंसर परीक्षण स्लाइडर्स',
    sensorOverrideSubtitle: 'AI सलाह जांचने के लिए स्लाइडर्स बदलकर देखें',

    // Analytics
    analyticsTitle: 'मृदा सेंसर विश्लेषण एवं आलेख',
    analyticsSubtitle: 'मिट्टी की नमी, पीएच, तापमान एवं पोषक तत्वों का ऐतिहासिक ग्राफ़।',
    analyticsExportCsv: 'डेटा डाउनलोड करें (CSV)',
    analyticsMoistureTab: 'मिट्टी की नमी',
    analyticsTempTab: 'तापमान',
    analyticsPhTab: 'पीएच (pH)',
    analyticsNpkTab: 'उर्वरक मात्रा (NPK)',

    // Hardware Architecture
    hardwareBadge: 'IoT हार्डवेयर एवं बनावट',
    hardwareTitle: 'प्रणाली संरचना एवं सेंसर विवरण',
    hardwareSubtitle: 'खेत में लगे सेंसर और कंट्रोलर की कार्यप्रणाली।',
    hardwareTabSpecs: 'हार्डवेयर सेंसर',
    hardwareTabArch: '६-स्तरीय संरचना',

    // About & Scope
    aboutBadge: 'प्रोजेक्ट के बारे में',
    aboutTitle: 'सटीक कृषि हेतु आधुनिक तकनीक',
    aboutDescription: 'भारतीय किसानों को मिट्टी के लाइव सेंसर और AI कृषि सलाह द्वारा लागत घटाने, पानी बचाने और पैदावार बढ़ाने में सक्षम बनाना।',
    aboutRealtimeSensing: 'रीयल-टाइम सेंसर मॉनिटरिंग',
    aboutWaterSavings: 'पानी की ३०-४०% बचत',
    aboutAgronomyEngine: 'AI कृषि सलाहकार',
    aboutEdgeController: 'ऑटोमैटिक सिंचाई नियंत्रण',
    aboutAdvantages: 'प्रोजेक्ट के मुख्य लाभ',
    aboutLimitations: 'वर्तमान सीमाएं',
    aboutFutureScope: 'भविष्य की योजनाएं',
    aboutSocialImpact: 'सामाजिक व किसान हित',
    aboutSocialImpactDesc: 'पारंपरिक खेती को डिजिटल बनाकर किसानों की आमदनी बढ़ाना एवं प्राकृतिक संसाधनों का संरक्षण करना।',

    // Community & Contact
    communityBadge: 'किसान प्रतिक्रिया एवं प्रश्नोत्तरी',
    communityTitle: 'किसान भाइयों के अनुभव एवं सवाल',
    communityShareExperience: 'अपना अनुभव साझा करें',
    communityYourName: 'आपका नाम',
    communityRole: 'व्यवसाय / पद',
    communityRoleFarmer: 'किसान',
    communityRoleStudent: 'छात्र',
    communityRoleAgronomist: 'कृषि विशेषज्ञ',
    communityRoleResearcher: 'शोधकर्ता',
    communityRoleTech: 'तकनीक प्रेमी',
    communityLocation: 'स्थान / जिला',
    communityRating: 'ऐप रेटिंग (स्टार)',
    communityComment: 'आपकी प्रतिक्रिया',
    communityCommentPlaceholder: 'यह ऐप आपकी खेती में कैसे मददगार रहा?',
    communitySubmitFeedback: 'प्रतिक्रिया भेजें',
    communitySubmittedNotice: 'धन्यवाद! आपकी प्रतिक्रिया सुरक्षित कर ली गई है।',
    communityReviewsHeader: 'किसानों की समीक्षाएं:',
    contactSupport: 'सहायता एवं संपर्क',
    contactHelpline: 'किसान हेल्पलाइन',
    contactLab: 'डिजिटल कृषि नवाचार केंद्र',
    footerTitle: 'स्मार्ट कृषि IoT एवं AI मंच',
    footerSlogan: '"उर्वरक मिट्टी • सही निर्णय • भरपूर पैदावार"',

    // Farm Management Specific
    farmsBadge: 'खेत प्रबंधन',
    farmsTitle: 'खेत एवं फसल प्रबंधन',
    farmsSubtitle: 'अपने विभिन्न खेतों, फसलों और सेंसर का सुव्यवस्थित प्रबंधन करें।',
    farmsAddNewBtn: '+ नया खेत जोड़ें',
    farmsArea: 'क्षेत्रफल',
    farmsAcres: 'एकड़',
    farmsSoilType: 'मिट्टी का प्रकार',
    farmsIrrigation: 'सिंचाई विधि',
    farmsSownDate: 'बुवाई की तारीख',
    farmsClickToLoad: 'इस खेत का डेटा लोड करने के लिए क्लिक करें',
    farmsModalTitle: 'नया खेत जोड़ें',
    farmsPlotName: 'खेत / प्लॉट का नाम',
    farmsCropType: 'फसल का प्रकार',
    farmsCropVariety: 'फसल की किस्म',
    farmsEsp32NodeId: 'ESP32 सेंसर आईडी',
    farmsCancel: 'रद्द करें',
    farmsSavePlot: 'खेत सुरक्षित करें',

    // Problem & Solution (Farmer Centric)
    probSolBadge: 'वर्तमान कृषि की चुनौतियाँ एवं समाधान',
    probSolTitle: 'खेती की प्रमुख समस्याएं और आधुनिक समाधान',
    probSolSubtitle: 'अंदाजे से खेती करने के बजाय मिट्टी की लाइव स्थिति जानकर पानी और खाद का सही उपयोग करें।',
    prob1Title: 'मिट्टी की सही जानकारी न होना',
    prob1Desc: 'पारंपरिक मिट्टी जांच में हफ्तों लगते हैं, जिससे सही समय पर नमी और खाद का पता नहीं चलता।',
    prob2Title: 'पानी की बर्बादी या कमी',
    prob2Desc: 'बिना जरूरत सिंचाई करने से भूजल नष्ट होता है और जड़ों को नुकसान पहुँचता है।',
    prob3Title: 'उर्वरकों का असंतुलित उपयोग',
    prob3Desc: 'अत्यधिक रासायनिक खाद से मिट्टी की उर्वरता घटती है और लागत बढ़ती है।',
    prob4Title: 'अनुपयुक्त फसल का चुनाव',
    prob4Desc: 'मिट्टी के पीएच और नमी के विपरीत फसल बोने से पैदावार कम हो जाती है।',
    prob5Title: 'रोगों की देर से पहचान',
    prob5Desc: 'पत्तियों पर फफूंद और कीटों के लक्षण समय पर न पहचानने से पूरी फसल बर्बाद हो सकती है।',
    prob6Title: 'मौसम के अनिश्चित बदलाव',
    prob6Desc: 'अचानक बारिश या तेज धूप से सिंचाई और पोषक तत्वों का संतुलन बिगड़ जाता है।',

    solBadge: 'स्मार्ट एवं सटीक कृषि समाधान',
    solTitle: 'सेंसर + आधुनिक AI का सरल संगम',
    solSubtitle: 'खेत में लगे सेंसर मोबाइल पर सटीक स्थिति बताते हैं और AI सही निर्णय लेने में मदद करता है।',
    solPipelineTitle: 'खेत से मोबाइल तक 4 सरल चरण',
    solPipelineSubtitle: 'हर चरण को समझने के लिए नीचे दिए गए कार्ड पर क्लिक करें',
    solPipelineLatency: 'सटीक एवं त्वरित',
    solStep1Title: '1. खेत की उपजाऊ मिट्टी',
    solStep1Sub: 'फसल की जड़ का परिवेश',
    solStep1Desc: 'दोमट या काली मिट्टी में फसल की जड़ों को संतुलित नमी और पोषक तत्वों की जरूरत होती है।',
    solStep2Title: '2. मिट्टी जांच सेंसर',
    solStep2Sub: 'नमी, पीएच (pH) और NPK',
    solStep2Desc: 'खेत में लगे सेंसर मिट्टी की नमी %, पीएच मान और नाइट्रोजन-फास्फोरस-पोटाश मापते हैं।',
    solStep3Title: '3. वायरलेस सेंसर डिवाइस',
    solStep3Sub: 'सुरक्षित डेटा संकलन',
    solStep3Desc: 'सेंसर से प्राप्त जानकारी को तुरंत डिजिटल रूप में तैयार किया जाता है।',
    solStep4Title: '4. क्लाउड एवं मोबाइल सिंक',
    solStep4Sub: 'इंटरनेट से सीधी कनेक्टिविटी',
    solStep4Desc: 'खेत का डेटा बिना किसी देरी के सीधे आपके मोबाइल फोन पर उपलब्ध होता है।',
    solStep5Title: '5. कृषि AI सलाहकार',
    solStep5Sub: 'सटीक निर्णय प्रणाली',
    solStep5Desc: 'मिट्टी की स्थिति, फसल की किस्म और मौसम को देखकर AI किसान को सही सलाह देता है।',
    solStep6Title: '6. किसान डैशबोर्ड',
    solStep6Sub: 'आसान मोबाइल इंटरफेस',
    solStep6Desc: 'स्क्रीन पर मिट्टी के मीटर, अलर्ट और मोटर पंप चलाने के आसान बटन मिलते हैं।',
    solStep7Title: '7. सशक्त व समृद्ध किसान',
    solStep7Sub: 'कम लागत, बंपर पैदावार',
    solStep7Desc: 'सही मात्रा में पानी और खाद देकर किसान पानी और पैसे की भारी बचत करता है।',
  },

  en: {
    // Navigation & General
    brandTitle: 'AgriSystems',
    brandSubtitle: 'Precision Environmental Intelligence',
    langSelectLabel: '🌐 Language',
    aiAssistantNav: '🤖 AI Farmer Assistant',
    dashboardNav: 'Dashboard',
    menuNav: 'Menu',
    closeMenu: 'Close Menu',
    simMode: 'Simulation',
    liveMode: 'IoT Live',
    simNotice: 'Simulation Active: Sensor values are updated dynamically. Adjust sliders to test AI responses!',
    switchToFixed: 'Switch to Fixed Hardware',
    streamPaused: 'Paused',
    streaming: 'Streaming',
    refreshBtn: 'Refresh',

    // Navigation Categories
    navCatCore: 'Core Telemetry & AI',
    navCatAnalytics: 'Analytics & Farm Infrastructure',
    navCatDocs: 'Documentation & Support',

    // Nav items
    navDashboard: 'IoT Dashboard',
    navDashboardDesc: 'Real-time telemetry & soil metrics',
    navChatbot: 'AI Farmer Assistant',
    navChatbotDesc: 'Instant farming Q&A & advisory',
    navCrops: 'Crop Advisor',
    navCropsDesc: 'Yield optimization & crop suitability',
    navIrrigation: 'Smart Irrigation',
    navIrrigationDesc: 'Automated drip & valve control',
    navDisease: 'Disease AI',
    navDiseaseDesc: 'Leaf photo diagnosis & treatment',
    navAnalytics: 'Soil Analytics',
    navAnalyticsDesc: 'Historical trends & nutrient breakdown',
    navFarms: 'Farm Plots',
    navFarmsDesc: 'Multi-field management & zones',
    navHardware: 'IoT Hardware',
    navHardwareDesc: 'Sensor specs & circuit schema',
    navAlerts: 'Alerts & Weather',
    navAlertsDesc: 'Live alerts, forecasts & microclimate',
    navAbout: 'About & Scope',
    navAboutDesc: 'Project vision, advantages & scope',
    navCommunity: 'Community & FAQ',
    navCommunityDesc: 'Farmer feedback & expert Q&A',

    // Hero Section
    heroPill: 'Smart Soil • Smarter Decisions • Optimal Harvests',
    heroTitle1: 'Precision Farming Powered by',
    heroTitleHighlight1: 'IoT Telemetry',
    heroTitleHighlight2: 'AI Intelligence',
    heroSubtitle: 'Monitor soil health in real time, prevent nutrient deficiencies, optimize drip irrigation schedules, and receive verified agricultural guidance through our AI advisory.',
    heroCtaMonitor: 'Start Monitoring',
    heroCtaAI: 'Consult AI Assistant',
    heroCtaSimToggle: 'Demo Simulation',
    heroStatTelemetry: '24/7',
    heroStatTelemetryDesc: 'Soil Telemetry',
    heroStatIoT: 'Real-Time',
    heroStatIoTDesc: 'IoT Node Stream',
    heroStatAI: 'AI Guided',
    heroStatAIDesc: 'Crop Advisor',
    heroStatSavings: '30%+',
    heroStatSavingsDesc: 'Water Savings',
    heroNodeLive: 'ESP32 Field Node #01 • Live',
    heroSoilStatus: 'Soil Status: Healthy (Score 82)',
    heroSoilStatusDesc: 'Moisture & pH optimal for Wheat, Soybean, and Tomatoes.',

    // Prominent Chatbot Card on Dashboard
    prominentAITitle: '🤖 AI Farmer Assistant',
    prominentAISubtitle: 'Ask anything about your farm — crops, fertilizers, pests, water, or weather!',
    prominentAICta: '💬 Ask Question',
    categoryCrops: '🌱 Crops',
    categoryWater: '💧 Water',
    categoryWeather: '🌦️ Weather',
    categorySoil: '🪴 Soil',
    categoryFertilizer: '🌾 Fertilizer',
    categoryPest: '🐛 Pest & Disease',
    categoryPlanning: '📈 Farm Planning',

    // Dashboard Telemetry
    dashTitle: 'Real-Time Soil & Micro-Climate Telemetry',
    dashSubtitle: 'Live field parameters captured via ESP32 Edge Gateway & Probes.',
    soilHealthTitle: 'Soil Health Index Diagnostic',
    soilHealthStatus: 'Soil Status',
    soilHealthMoisture: 'Moisture',
    soilHealthPH: 'pH Level',
    soilHealthThermal: 'Thermal',
    soilHealthNPK: 'NPK Ratio',
    actionableAdvice: 'Actionable Advice',

    // Sensor Cards
    sensorMoistureTitle: 'Soil Moisture',
    sensorMoistureTarget: 'Target Range: 55% - 70%',
    sensorTempTitle: 'Soil Temp',
    sensorTempTarget: 'Root Zone: 18°C - 28°C',
    sensorPHTitle: 'Soil pH',
    sensorPHTarget: 'Neutral Band: 6.0 - 7.2',
    sensorNPKTitle: 'NPK Nutrients',
    sensorNPKTarget: 'Balanced Soil Nutrient Index',
    sensorClimateTitle: 'Air Climate & Rainfall',
    sensorClimateTarget: 'Reservoir Level',

    statusLow: 'Low',
    statusOptimal: 'Optimal',
    statusHigh: 'High',
    statusAcidic: 'Acidic',
    statusAlkaline: 'Alkaline',
    statusNeutral: 'Neutral',
    statusNormal: 'Normal',
    statusExcellent: 'Excellent',
    statusHealthy: 'Healthy',
    statusModerate: 'Moderate',
    statusDegraded: 'Degraded',

    // Overrides / Sliders
    interactiveOverrides: 'Interactive Sensor Overrides',
    interactiveSubtitle: 'Adjust sliders to evaluate AI logic',
    overrideMoisture: 'Moisture Override',
    overridePH: 'Soil pH Override',
    overrideTemp: 'Soil Temp Override',
    overrideNitrogen: 'Nitrogen Override',

    // Chatbot Component
    chatBadge: 'AI Agricultural Decision Support',
    chatMainTitle: 'AI Farmer Assistant',
    chatMainSubtitle: 'Ask anything about crops, soil nutrients, disease symptoms, or irrigation. The AI leverages your live sensor metrics to give verified guidance.',
    chatLiveContext: 'Live Telemetry Stream Active:',
    chatPlaceholder: 'Ask AgriAI about crops, soil pH, irrigation timing, or pests...',
    chatSendBtn: 'Send',
    chatCopied: 'Copied',
    chatCopy: 'Copy',
    chatListen: 'Listen',
    chatThinking: 'AgriAI is analyzing real-time agronomic data...',
    chatPromptIdeas: 'Prompt Ideas:',
    chatDisclaimerTitle: 'Agronomic Safety Advisory:',
    chatDisclaimerText: 'AI-generated guidance is based on established agricultural science and ICAR/university recommendations. Verify product labels and consult regional KVK experts before applying chemicals.',
    chatCloseModal: 'Close Window',
    chatQuickTopics: 'Quick Topics:',

    // Crop Recommendation
    cropBadge: 'Soil-Driven Planning',
    cropTitle: 'Smart Crop Recommendation',
    cropSubtitle: 'Calculates high-yield crop matches matching your soil pH, NPK, and climate.',
    cropSuitability: 'Suitability',
    cropSeason: 'Season',
    cropWaterNeed: 'Water Need',
    cropGrowthDays: 'Growth Period',
    cropIdealPH: 'Ideal pH',
    cropIdealTemp: 'Ideal Temp',
    cropIdealMoisture: 'Ideal Moisture',
    cropIdealNPK: 'Ideal NPK',
    cropRecCalculateBtn: 'Recalculate',
    cropWhySuitable: 'Why is this crop suitable?',
    cropFilterSeason: 'Filter Season',
    cropFilterAll: 'All Crops',
    cropFilterKharif: 'Kharif (Monsoon)',
    cropFilterRabi: 'Rabi (Winter)',

    // Smart Irrigation
    irrigationBadge: 'Water Conservation & Pump Automation',
    irrigationTitle: 'Smart Irrigation Control System',
    irrigationSubtitle: 'Automate irrigation based on moisture thresholds and rainfall interlock.',
    irrigationValveNode: 'Irrigation Valve Node',
    irrigationPumpControl: 'Relay Pump Control',
    irrigationAutoOn: 'Auto Logic ON',
    irrigationManual: 'Manual Mode',
    irrigationCurrentMoisture: 'Current Soil Moisture',
    irrigationTargetZone: 'Target Zone: 55% - 70%',
    irrigationPumpOnBtn: 'PUMP ON',
    irrigationPumpOffBtn: 'PUMP OFF',
    irrigationStatusActive: 'DRIP IRRIGATION ACTIVE 💧',
    irrigationStatusIdle: 'IDLE / PUMP OFF',
    irrigationLogicTitle: 'Automated Decision Logic Pipeline',
    irrigationStep1: '1. Measure Soil Moisture',
    irrigationStep2: '2. Is Moisture < 55% Threshold?',
    irrigationStep3: '3. Check Rain Sensor / Forecast',
    irrigationStep4: '4. Decision Outcome',
    irrigationTriggerNeeded: 'YES (Trigger Needed)',
    irrigationSufficient: 'NO (Sufficient Moisture)',
    irrigationActionOpen: 'Activate Drip Valve',
    irrigationActionHold: 'Hold Water / Standby',
    irrigationSafetyNotice: '⚡ Safe Automation: Drip irrigation automatically terminates once soil reaches 68% moisture capacity.',

    // Disease Detection
    diseaseBadge: 'AI Computer Vision Assistant',
    diseaseTitle: 'AI Crop Disease Diagnosis',
    diseaseSubtitle: 'Upload a photo of damaged foliage or select sample field leaves to receive instant AI disease detection and organic remedies.',
    diseaseUploadTitle: 'Upload Leaf Image or Choose Sample',
    diseaseClickOrDrag: 'Click or Drag leaf photo here',
    diseaseFileLimit: 'PNG, JPG up to 5MB',
    diseaseSelectDemo: 'Or select a demo sample:',
    diseaseDescribeSymptoms: 'Describe Symptoms (Optional):',
    diseaseSymptomsPlaceholder: 'e.g., yellow halos on lower tomato leaves',
    diseaseAnalyzeBtn: 'Analyze Crop Health',
    diseaseAnalyzing: 'Analyzing Patterns...',
    diseaseVisionOutput: 'AI Vision Output',
    diseaseConfidence: 'Confidence:',
    diseaseObservedSymptoms: 'Observed Field Symptoms:',
    diseaseOrganicRemedies: 'Recommended Organic & Bio-Treatments:',
    diseaseChemicalOption: 'Chemical Option (If severe):',
    diseasePreventiveMeasures: 'Preventive Measures:',
    diseaseDisclaimer: 'Note: AI disease detection is for educational and decision-support guidance. Follow product labels and consult local KVK experts before chemical applications.',

    // Farm Management
    farmBadge: 'Plot Management',
    farmTitle: 'Multi-Field Management Panel',
    farmSubtitle: 'Monitor multiple farm parcels, crops, varieties, and dedicated sensors.',
    farmAddNewBtn: '+ Add New Field',
    farmActivePlot: 'Selected Plot',
    farmAreaAcres: 'Area',
    farmPlantingDate: 'Planting Date',
    farmSoilType: 'Soil Type',
    farmIrrigationMethod: 'Irrigation Method',
    farmDeviceSensor: 'Sensor ID',
    farmStatusNeedsWater: 'Needs Irrigation',
    farmStatusGood: 'Healthy',

    // Weather & Alerts
    alertsBadge: 'Field Intelligence & Warnings',
    alertsTitle: 'Weather Forecast & Farm Alert Center',
    alertsSubtitle: 'Real-time threshold notifications and localized atmospheric weather conditions.',
    weatherTitle: 'Local Field Micro-Climate',
    weatherHumidity: 'Humidity',
    weatherRainProb: 'Rain Prob',
    weatherWind: 'Wind',
    weatherOutlook: '3-Day Field Outlook:',
    alertsNotifications: 'Threshold Notifications',
    alertsMarkAllRead: 'Mark All Read',
    alertsAll: 'All',
    alertsUnread: 'Unread',
    alertsCritical: 'Critical',
    alertsNoAlerts: 'No alerts match the selected filter.',

    // Community & Footer
    faqBadge: 'Help & Knowledge',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Learn how AgriSystems operates and how to maximize crop yields.',
    footerTagline: 'Precision Environmental Intelligence Platform for Indian Farmers',
    footerRights: 'All rights reserved',

    // Helper & Telemetry Aliases
    quickCrops: 'Crop Choice & Varieties',
    quickIrrigation: 'Irrigation & Drip Schedule',
    quickFertilizer: 'Fertilizer & NPK Management',
    quickDisease: 'Disease & Pest Control',
    quickWeather: 'Weather & Rainfall Forecast',
    aiAssistantHeader: 'AgriAI Expert Farmer Assistant',
    aiAssistantTitle: '24/7 Smart Agronomy Advisor',
    aiAssistantSubtitle: 'Get verified scientific guidance on soil nutrients, irrigation schedules, pest remedies, and crop selection in real time.',
    liveTelemetryTitle: 'Live IoT Telemetry Stream',
    soilMoistureLabel: 'Soil Moisture',
    soilTempLabel: 'Soil Temp',
    soilPhLabel: 'Soil pH',
    npkNutrientsLabel: 'NPK Nutrients',
    airClimateLabel: 'Air Climate',
    quickActionsHeading: 'Farmer Priority Topics',
    copiedBtn: 'Copied!',
    copyBtn: 'Copy',
    listenAudioBtn: 'Listen Voice',
    aiAnalyzingMsg: 'AgriAI is analyzing field telemetry...',
    suggestedQuestionsHeading: 'Prompt Suggestions',
    sendBtn: 'Send',
    safetyAdvisoryText: 'This advisory is generated from calibrated field sensors and agronomic models. Verify with local Krishi Vigyan Kendra before high-dose chemical application.',
    dashboardTitle: 'Real-Time Soil & Micro-Climate Telemetry',
    dashboardSubtitle: 'Live field parameters captured via ESP32 Edge Gateway & Capacitive Probes.',
    soilHealthIndex: 'Soil Health Index',
    soilHealthDiagnostic: 'Soil Health Index Diagnostic',
    sensorOverrideTitle: 'Interactive Sensor Overrides',
    sensorOverrideSubtitle: 'Adjust sliders to evaluate AI logic',

    // Analytics
    analyticsTitle: 'Historical Sensor Analytics & Trends',
    analyticsSubtitle: 'Continuous 7-day soil moisture, thermal, pH, and NPK trends captured from ESP32 field probes.',
    analyticsExportCsv: 'Export Telemetry CSV',
    analyticsMoistureTab: 'Soil Moisture',
    analyticsTempTab: 'Temperature',
    analyticsPhTab: 'Soil pH',
    analyticsNpkTab: 'NPK Nutrients',

    // Hardware Architecture
    hardwareBadge: 'IoT Hardware Specifications & Circuit Schematics',
    hardwareTitle: 'Hardware Architecture & Sensor Specifications',
    hardwareSubtitle: 'Detailed overview of the edge microcontroller, sensor probes, communication protocols, and cloud pipeline.',
    hardwareTabSpecs: 'Hardware Specs',
    hardwareTabArch: '6-Layer Architecture',

    // About & Scope
    aboutBadge: 'System Overview & Roadmap',
    aboutTitle: 'About Smart Agriculture IoT & AI Platform',
    aboutDescription: 'A cutting-edge precision agriculture ecosystem combining capacitive soil sensors, ESP32 edge intelligence, and agronomy AI to empower Indian farmers with data-driven decision support.',
    aboutRealtimeSensing: 'Real-Time Sensing',
    aboutWaterSavings: '30-40% Water Savings',
    aboutAgronomyEngine: 'Agronomy AI Engine',
    aboutEdgeController: 'Automated Edge Control',
    aboutAdvantages: 'Key Advantages',
    aboutLimitations: 'Current Limitations',
    aboutFutureScope: 'Future Scope & Scaling',
    aboutSocialImpact: 'Social & Agrarian Impact',
    aboutSocialImpactDesc: 'Empowering smallholder farmers with scientific soil intelligence to optimize fertilizer usage, conserve freshwater resources, and prevent climate-induced crop losses.',

    // Community & Contact
    communityBadge: 'Community & User Ratings',
    communityTitle: 'Farmer & Researcher Feedback',
    communityShareExperience: 'Share Your Field Experience',
    communityYourName: 'Your Name',
    communityRole: 'Role',
    communityRoleFarmer: 'Farmer',
    communityRoleStudent: 'Student',
    communityRoleAgronomist: 'Agronomist',
    communityRoleResearcher: 'Researcher',
    communityRoleTech: 'Tech Enthusiast',
    communityLocation: 'Location',
    communityRating: 'Overall System Rating',
    communityComment: 'Feedback Comments',
    communityCommentPlaceholder: 'How useful is the IoT dashboard and AI Assistant for your farming?',
    communitySubmitFeedback: 'Submit Feedback',
    communitySubmittedNotice: 'Thank you! Your feedback has been published.',
    communityReviewsHeader: 'Community Reviews:',
    contactSupport: 'Project Contact & Support',
    contactHelpline: 'Agri Helpline',
    contactLab: 'Center for Precision AgTech & AI',
    footerTitle: 'Smart Agriculture IoT & AI Platform',
    footerSlogan: '"Smart Soil. Smarter Decisions. Better Harvests."',

    // Farm Management Specific
    farmsBadge: 'Plot Management',
    farmsTitle: 'Multi-Field Management Panel',
    farmsSubtitle: 'Monitor multiple farm parcels, crops, varieties, and dedicated sensors.',
    farmsAddNewBtn: '+ Add New Field',
    farmsArea: 'Area',
    farmsAcres: 'acres',
    farmsSoilType: 'Soil Type',
    farmsIrrigation: 'Irrigation',
    farmsSownDate: 'Sown Date',
    farmsClickToLoad: 'Click to select and monitor this plot',
    farmsModalTitle: 'Add New Farm Plot',
    farmsPlotName: 'Plot Name',
    farmsCropType: 'Crop Type',
    farmsCropVariety: 'Crop Variety',
    farmsEsp32NodeId: 'ESP32 Node ID',
    farmsCancel: 'Cancel',
    farmsSavePlot: 'Save Farm Plot',

    // Problem & Solution (Farmer Centric)
    probSolBadge: 'Agricultural Challenges & Solutions',
    probSolTitle: 'Challenges in Traditional Farming & The Smart Solution',
    probSolSubtitle: 'Move beyond guesswork with real-time soil visibility, AI crop guidance, and smart water management.',
    prob1Title: 'Lack of Real-Time Soil Info',
    prob1Desc: 'Traditional soil tests take weeks, leaving farmers without current moisture, pH, and nutrient data.',
    prob2Title: 'Over & Under Irrigation',
    prob2Desc: 'Watering on rigid schedules wastes water, increases electricity bills, and stresses plant root systems.',
    prob3Title: 'Unbalanced Fertilizer Application',
    prob3Desc: 'Applying excessive NPK fertilizers degrades soil structure and inflates farming input costs.',
    prob4Title: 'Suboptimal Crop Selection',
    prob4Desc: 'Sowing crops poorly matched to soil pH, temperature, or seasonal moisture lowers final yield.',
    prob5Title: 'Undetected Plant Diseases',
    prob5Desc: 'Fungal leaf spots and pest outbreaks spread silently before visible symptoms are caught.',
    prob6Title: 'Unpredictable Weather Shocks',
    prob6Desc: 'Unexpected rains make recent irrigation wasteful and leach valuable soil nutrients.',

    solBadge: 'The Precision Agriculture Solution',
    solTitle: 'Field Sensors + Cloud + AI Guidance',
    solSubtitle: 'Field probes send live soil metrics to your phone while AI delivers tailored farming advice.',
    solPipelineTitle: 'From Soil to Phone in Simple Steps',
    solPipelineSubtitle: 'Select any phase to understand how data flows seamlessly to support your farm',
    solPipelineLatency: 'Instant & Live',
    solStep1Title: '1. Agricultural Soil',
    solStep1Sub: 'Physical Field Environment',
    solStep1Desc: 'Crop roots absorb water and nutrients in loamy/clay soil under variable humidity & weather.',
    solStep2Title: '2. Soil Field Sensors',
    solStep2Sub: 'Moisture, pH & NPK Probes',
    solStep2Desc: 'Probes measure volumetric water content %, soil pH potential, and NPK nutrient levels continuously.',
    solStep3Title: '3. IoT Smart Node',
    solStep3Sub: 'Edge Data Processing',
    solStep3Desc: 'Digitizes sensor signals, calibrates readings, and prepares secure data packets.',
    solStep4Title: '4. Cloud & Mobile Sync',
    solStep4Sub: 'Wireless Telemetry Bus',
    solStep4Desc: 'Transmits encrypted telemetry instantly to your mobile app and cloud database.',
    solStep5Title: '5. AgriAI Intelligence Engine',
    solStep5Sub: 'Gemini AI Advisor',
    solStep5Desc: 'Analyzes live moisture, soil pH, NPK ratios, and weather forecasts to synthesize clear farming advice.',
    solStep6Title: '6. Farmer Dashboard',
    solStep6Sub: 'Live Telemetry & Relay',
    solStep6Desc: 'Displays easy-to-read gauges, weather alerts, crop recommendations, and one-tap pump control.',
    solStep7Title: '7. Empowered Farmer',
    solStep7Sub: 'Higher Yield & Savings',
    solStep7Desc: 'Farmer applies precise water and balanced fertilizer, maximizing harvest quality and profit.',
  },
};
