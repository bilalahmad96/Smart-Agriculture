import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { RealtimeDashboard } from './components/RealtimeDashboard';
import { SensorCharts } from './components/SensorCharts';
import { AIChatbot } from './components/AIChatbot';
import { CropRecommendation } from './components/CropRecommendation';
import { SmartIrrigation } from './components/SmartIrrigation';
import { DiseaseDetection } from './components/DiseaseDetection';
import { HardwareArchitecture } from './components/HardwareArchitecture';
import { AlertsAndWeather } from './components/AlertsAndWeather';
import { FarmManagement } from './components/FarmManagement';
import { AboutAndScope } from './components/AboutAndScope';
import { CommunityAndFAQ } from './components/CommunityAndFAQ';
import { AuthScreen } from './components/AuthScreen';
import { WelcomeLoadingScreen } from './components/WelcomeLoadingScreen';
import { UserProfileModal } from './components/UserProfileModal';
import { useAuth } from './context/AuthContext';
import { Sprout } from 'lucide-react';

import { SensorData, SoilHealthScore, FarmField } from './types';
import { initialSensorData, sampleFields } from './data/agriculturalData';

export default function App() {
  const { isAuthenticated, isLoading, user } = useAuth();

  // Welcome Loading screen transition state
  const [welcomeTransition, setWelcomeTransition] = useState<{
    mode: 'login' | 'signup';
    userName?: string;
  } | null>(null);

  const [sensorData, setSensorData] = useState<SensorData>(initialSensorData);
  const [isSimulationMode, setIsSimulationMode] = useState<boolean>(true);
  const [isLiveUpdating, setIsLiveUpdating] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [fields, setFields] = useState<FarmField[]>(sampleFields);
  const [activeFieldId, setActiveFieldId] = useState<string>('f-01');
  const [isChatModalOpen, setIsChatModalOpen] = useState<boolean>(false);

  // Compute Soil Health Index dynamically
  const soilHealth: SoilHealthScore = React.useMemo(() => {
    let mScore = 25;
    if (sensorData.soilMoisture < 45 || sensorData.soilMoisture > 80) mScore = 16;
    if (sensorData.soilMoisture < 30 || sensorData.soilMoisture > 90) mScore = 8;

    let phScore = 25;
    if (sensorData.soilPH < 5.8 || sensorData.soilPH > 7.6) phScore = 16;
    if (sensorData.soilPH < 5.0 || sensorData.soilPH > 8.5) phScore = 8;

    let tScore = 25;
    if (sensorData.soilTemp < 15 || sensorData.soilTemp > 32) tScore = 16;

    let npkScore = 25;
    if (sensorData.nitrogen < 40 || sensorData.phosphorus < 30 || sensorData.potassium < 40) npkScore = 16;

    const total = mScore + phScore + tScore + npkScore;
    let status: 'Excellent' | 'Healthy' | 'Moderate' | 'Degraded' = 'Healthy';
    if (total >= 90) status = 'Excellent';
    else if (total >= 75) status = 'Healthy';
    else if (total >= 55) status = 'Moderate';
    else status = 'Degraded';

    return {
      score: total,
      status,
      summary: `Your soil currently maintains a ${status.toLowerCase()} health index of ${total}/100. Soil pH is ${sensorData.soilPH} and moisture is ${sensorData.soilMoisture}%.`,
      recommendations: [
        sensorData.soilMoisture < 55
          ? 'Consider activating drip irrigation to restore optimal moisture.'
          : 'Moisture and nutrients are in a favorable range. Maintain current irrigation scheduling.',
      ],
      breakdown: {
        moistureScore: mScore,
        phScore: phScore,
        tempScore: tScore,
        npkScore: npkScore,
      },
    };
  }, [sensorData]);

  // Periodic sensor telemetry simulation drift (only runs when authenticated)
  useEffect(() => {
    if (!isAuthenticated || !isLiveUpdating || !isSimulationMode) return;

    const interval = setInterval(() => {
      setSensorData((prev) => {
        // Subtle drift
        const moistureDelta = (Math.random() - 0.5) * 1.5;
        const tempDelta = (Math.random() - 0.5) * 0.2;
        const newMoisture = Math.min(88, Math.max(25, Number((prev.soilMoisture + moistureDelta).toFixed(1))));
        const newTemp = Number((prev.soilTemp + tempDelta).toFixed(1));

        return {
          ...prev,
          soilMoisture: newMoisture,
          soilTemp: newTemp,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isAuthenticated, isLiveUpdating, isSimulationMode]);

  const activeField = fields.find((f) => f.id === activeFieldId) || fields[0];

  // 1. Initial Session Verification Splash
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDFCF7] flex flex-col items-center justify-center space-y-4 text-[#1A1A1A]">
        <div className="w-14 h-14 rounded-2xl bg-[#507D2A] text-[#FDFCF7] flex items-center justify-center shadow-lg animate-pulse">
          <Sprout className="w-8 h-8" />
        </div>
        <div className="text-center space-y-1">
          <h2 className="font-serif font-bold text-lg text-[#1A1A1A]">Smart Agriculture</h2>
          <p className="text-xs text-[#8AA382] font-semibold tracking-wider uppercase">
            Verifying Session...
          </p>
        </div>
      </div>
    );
  }

  // 2. Dedicated Full-Screen Welcome Loading Screen (1.5 - 2.5 seconds)
  if (welcomeTransition) {
    return (
      <WelcomeLoadingScreen
        mode={welcomeTransition.mode}
        userName={welcomeTransition.userName || user?.fullName}
        projectName="Smart Agriculture"
        onComplete={() => setWelcomeTransition(null)}
      />
    );
  }

  // 3. Mandatory Full-Screen Authentication Gate (Protected Entry Point)
  if (!isAuthenticated) {
    return (
      <AuthScreen
        projectName="Smart Agriculture"
        onAuthSuccess={(data) => setWelcomeTransition(data)}
      />
    );
  }

  // 4. Authenticated Main Smart Agriculture Platform
  return (
    <div className="min-h-screen bg-[#FDFCF7] font-sans text-[#1A1A1A] selection:bg-[#507D2A] selection:text-[#FDFCF7] antialiased animate-in fade-in duration-500">
      
      {/* Sticky Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSimulationMode={isSimulationMode}
        setIsSimulationMode={setIsSimulationMode}
        isLiveUpdating={isLiveUpdating}
        setIsLiveUpdating={setIsLiveUpdating}
        onOpenChatModal={() => setIsChatModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          sensorData={sensorData}
          onNavigate={(id) => {
            setActiveTab(id);
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          isSimulationMode={isSimulationMode}
          onToggleSim={() => setIsSimulationMode(!isSimulationMode)}
        />

        {/* 2. Problem Statement & Architecture Diagram */}
        <ProblemSolution />

        {/* 3. Real-Time IoT Dashboard & Soil Health Score */}
        <RealtimeDashboard
          sensorData={sensorData}
          setSensorData={setSensorData}
          isSimulationMode={isSimulationMode}
          setIsSimulationMode={setIsSimulationMode}
          isLiveUpdating={isLiveUpdating}
          setIsLiveUpdating={setIsLiveUpdating}
          soilHealth={soilHealth}
          onOpenChatModal={() => setIsChatModalOpen(true)}
        />

        {/* 4. Sensor Analytics Charts */}
        <SensorCharts isSimulationMode={isSimulationMode} />

        {/* 5. 🌱 AgriAI Assistant (Chatbot) */}
        <AIChatbot sensorData={sensorData} activeField={activeField} />

        {/* 6. 🌾 Smart Crop Recommendation System */}
        <CropRecommendation sensorData={sensorData} />

        {/* 7. 💧 Smart Irrigation Control */}
        <SmartIrrigation sensorData={sensorData} setSensorData={setSensorData} />

        {/* 8. 🍃 AI Crop Disease Diagnosis */}
        <DiseaseDetection />

        {/* 9. Multi-Field Management Panel */}
        <FarmManagement
          fields={fields}
          setFields={setFields}
          activeFieldId={activeFieldId}
          setActiveFieldId={setActiveFieldId}
        />

        {/* 10. IoT Hardware Specs & 6-Layer Architecture */}
        <HardwareArchitecture />

        {/* 11. Weather & Farm Alerts */}
        <AlertsAndWeather sensorData={sensorData} />

        {/* 12. About Project, Advantages, Limitations, Future Scope */}
        <AboutAndScope />

        {/* 13. Community Feedback, FAQ Accordion, Contact & Footer */}
        <CommunityAndFAQ />
      </main>

      {/* Optional Fullscreen Overlay Modal for AI Farmer Assistant */}
      {isChatModalOpen && (
        <AIChatbot
          sensorData={sensorData}
          activeField={activeField}
          isModalMode={true}
          onClose={() => setIsChatModalOpen(false)}
        />
      )}

      {/* 🌾 Authenticated Farmer Profile & Account Modal */}
      <UserProfileModal />
    </div>
  );
}

