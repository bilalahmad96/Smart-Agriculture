import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { BarChart3, Download } from 'lucide-react';
import { sampleHistoricalReadings } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

interface SensorChartsProps {
  isSimulationMode: boolean;
}

export const SensorCharts: React.FC<SensorChartsProps> = ({ isSimulationMode }) => {
  const { language, trans } = useLanguage();
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [activeChart, setActiveChart] = useState<'moisture' | 'temp' | 'ph' | 'npk'>('moisture');

  // Multiplier or simulated time points based on selected range
  const getChartData = () => {
    if (timeRange === '1h') {
      return [
        { timeLabel: '10:00', soilMoisture: 61, soilTemp: 24.5, soilPH: 6.7, airTemp: 28.5, humidity: 69, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: '10:15', soilMoisture: 61, soilTemp: 24.6, soilPH: 6.7, airTemp: 28.8, humidity: 68, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: '10:30', soilMoisture: 62, soilTemp: 24.7, soilPH: 6.7, airTemp: 29.0, humidity: 68, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: '10:45', soilMoisture: 62, soilTemp: 24.8, soilPH: 6.7, airTemp: 29.1, humidity: 67, nitrogen: 58, phosphorus: 42, potassium: 65 },
      ];
    }
    if (timeRange === '7d') {
      const days = language === 'mr' 
        ? ['सोम', 'मंगळ', 'बुध', 'गुरू', 'शुक्र', 'शनि', 'रवि']
        : language === 'hi' 
        ? ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि']
        : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return [
        { timeLabel: days[0], soilMoisture: 65, soilTemp: 23.2, soilPH: 6.6, airTemp: 26.0, humidity: 75, nitrogen: 55, phosphorus: 40, potassium: 60 },
        { timeLabel: days[1], soilMoisture: 62, soilTemp: 24.0, soilPH: 6.6, airTemp: 27.5, humidity: 72, nitrogen: 56, phosphorus: 41, potassium: 62 },
        { timeLabel: days[2], soilMoisture: 58, soilTemp: 25.1, soilPH: 6.7, airTemp: 29.0, humidity: 68, nitrogen: 57, phosphorus: 41, potassium: 64 },
        { timeLabel: days[3], soilMoisture: 72, soilTemp: 22.8, soilPH: 6.7, airTemp: 24.5, humidity: 85, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: days[4], soilMoisture: 68, soilTemp: 23.5, soilPH: 6.7, airTemp: 26.2, humidity: 78, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: days[5], soilMoisture: 64, soilTemp: 24.5, soilPH: 6.7, airTemp: 28.0, humidity: 70, nitrogen: 58, phosphorus: 42, potassium: 65 },
        { timeLabel: days[6], soilMoisture: 62, soilTemp: 24.8, soilPH: 6.7, airTemp: 29.0, humidity: 68, nitrogen: 58, phosphorus: 42, potassium: 65 },
      ];
    }
    if (timeRange === '30d') {
      const wks = language === 'mr'
        ? ['आठवडा १', 'आठवडा २', 'आठवडा ३', 'आठवडा ४']
        : language === 'hi'
        ? ['सप्ताह 1', 'सप्ताह 2', 'सप्ताह 3', 'सप्ताह 4']
        : ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'];
      return [
        { timeLabel: wks[0], soilMoisture: 64, soilTemp: 22.5, soilPH: 6.5, airTemp: 25.0, humidity: 76, nitrogen: 50, phosphorus: 38, potassium: 55 },
        { timeLabel: wks[1], soilMoisture: 60, soilTemp: 23.8, soilPH: 6.6, airTemp: 27.0, humidity: 71, nitrogen: 54, phosphorus: 40, potassium: 58 },
        { timeLabel: wks[2], soilMoisture: 68, soilTemp: 24.2, soilPH: 6.7, airTemp: 28.1, humidity: 73, nitrogen: 57, phosphorus: 41, potassium: 62 },
        { timeLabel: wks[3], soilMoisture: 62, soilTemp: 24.8, soilPH: 6.7, airTemp: 29.0, humidity: 68, nitrogen: 58, phosphorus: 42, potassium: 65 },
      ];
    }
    return sampleHistoricalReadings;
  };

  const chartData = getChartData();

  const handleExportCSV = () => {
    const headers = 'Time,SoilMoisture(%),SoilTemp(C),SoilPH,AirTemp(C),Humidity(%),Nitrogen,Phosphorus,Potassium\n';
    const rows = chartData
      .map(
        (d) =>
          `${d.timeLabel},${d.soilMoisture},${d.soilTemp},${d.soilPH},${d.airTemp},${d.humidity},${d.nitrogen},${d.phosphorus},${d.potassium}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartAgri_SensorAnalytics_${timeRange}.csv`;
    a.click();
  };

  return (
    <section id="analytics" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-md border border-[#1A1A1A]/10 shadow-2xs">
          <div>
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-[#507D2A]" />
              <h2 className="text-2xl font-serif font-bold text-[#1A1A1A]">{trans.analyticsTitle}</h2>
            </div>
            <p className="text-[#4A4A4A] text-sm mt-1">
              {trans.analyticsSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Time Range Selector Buttons */}
            <div className="flex items-center bg-[#F4F5EE] p-1 rounded-md border border-[#507D2A]/20 text-xs font-semibold">
              {(['1h', '24h', '7d', '30d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-sm text-[10px] uppercase font-bold tracking-wider transition-colors ${
                    timeRange === range ? 'bg-[#507D2A] text-[#FDFCF7] shadow-2xs' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
                  }`}
                >
                  {range.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Export CSV Button */}
            <button
              onClick={handleExportCSV}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] font-bold text-[10px] uppercase tracking-[0.2em] rounded-md transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{trans.analyticsExportCsv}</span>
            </button>
          </div>
        </div>

        {/* Chart View Tabs */}
        <div className="flex items-center space-x-2 border-b border-[#1A1A1A]/10 pb-2 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveChart('moisture')}
            className={`px-4 py-2 rounded-md text-[11px] uppercase tracking-wider font-semibold transition-all ${
              activeChart === 'moisture' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A] hover:bg-[#F4F5EE]'
            }`}
          >
            {trans.analyticsMoistureTab}
          </button>
          <button
            onClick={() => setActiveChart('temp')}
            className={`px-4 py-2 rounded-md text-[11px] uppercase tracking-wider font-semibold transition-all ${
              activeChart === 'temp' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A] hover:bg-[#F4F5EE]'
            }`}
          >
            {trans.analyticsTempTab}
          </button>
          <button
            onClick={() => setActiveChart('ph')}
            className={`px-4 py-2 rounded-md text-[11px] uppercase tracking-wider font-semibold transition-all ${
              activeChart === 'ph' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A] hover:bg-[#F4F5EE]'
            }`}
          >
            {trans.analyticsPhTab}
          </button>
          <button
            onClick={() => setActiveChart('npk')}
            className={`px-4 py-2 rounded-md text-[11px] uppercase tracking-wider font-semibold transition-all ${
              activeChart === 'npk' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A] hover:bg-[#F4F5EE]'
            }`}
          >
            {trans.analyticsNpkTab}
          </button>
        </div>

        {/* Main Chart Container */}
        <div className="bg-white p-6 rounded-md border border-[#1A1A1A]/10 h-[380px] relative shadow-2xs">
          
          {isSimulationMode && (
            <div className="absolute top-4 right-6 text-[9px] uppercase tracking-[0.2em] text-[#507D2A] font-mono bg-[#F4F5EE] px-2.5 py-1 rounded border border-[#507D2A]/20 z-10 font-bold">
              {language === 'mr' ? 'सिम्युलेटेड डेटा' : language === 'hi' ? 'सिम्युलेटेड डेटा' : 'Simulated Stream'}
            </div>
          )}

          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'moisture' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(26,26,26,0.08)" />
                <XAxis dataKey="timeLabel" stroke="#4A4A4A" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#4A4A4A" fontSize={11} unit="%" />
                <Tooltip contentStyle={{ backgroundColor: '#FDFCF7', borderColor: 'rgba(26,26,26,0.15)', borderRadius: '6px', color: '#1A1A1A', fontSize: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="soilMoisture" name={language === 'mr' ? 'मातीतील ओलावा (%)' : language === 'hi' ? 'मिट्टी की नमी (%)' : 'Soil Moisture (%)'} stroke="#507D2A" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="humidity" name={language === 'mr' ? 'हवेतील आर्द्रता (%)' : language === 'hi' ? 'हवा की आर्द्रता (%)' : 'Air Humidity (%)'} stroke="#8AA382" strokeWidth={1.5} strokeDasharray="4 4" />
              </LineChart>
            ) : activeChart === 'temp' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(26,26,26,0.08)" />
                <XAxis dataKey="timeLabel" stroke="#4A4A4A" fontSize={11} />
                <YAxis domain={[10, 45]} stroke="#4A4A4A" fontSize={11} unit="°C" />
                <Tooltip contentStyle={{ backgroundColor: '#FDFCF7', borderColor: 'rgba(26,26,26,0.15)', borderRadius: '6px', color: '#1A1A1A', fontSize: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="soilTemp" name={language === 'mr' ? 'मातीचे तापमान (°C)' : language === 'hi' ? 'मिट्टी का तापमान (°C)' : 'Soil Temp (°C)'} stroke="#507D2A" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="airTemp" name={language === 'mr' ? 'हवेचे तापमान (°C)' : language === 'hi' ? 'हवा का तापमान (°C)' : 'Air Temp (°C)'} stroke="#C28E5C" strokeWidth={1.5} />
              </LineChart>
            ) : activeChart === 'ph' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(26,26,26,0.08)" />
                <XAxis dataKey="timeLabel" stroke="#4A4A4A" fontSize={11} />
                <YAxis domain={[5.0, 8.5]} stroke="#4A4A4A" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#FDFCF7', borderColor: 'rgba(26,26,26,0.15)', borderRadius: '6px', color: '#1A1A1A', fontSize: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="soilPH" name={language === 'mr' ? 'मातीचा सामू (pH)' : language === 'hi' ? 'मिट्टी का पीएच (pH)' : 'Soil pH'} stroke="#507D2A" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(26,26,26,0.08)" />
                <XAxis dataKey="timeLabel" stroke="#4A4A4A" fontSize={11} />
                <YAxis stroke="#4A4A4A" fontSize={11} unit=" mg/kg" />
                <Tooltip contentStyle={{ backgroundColor: '#FDFCF7', borderColor: 'rgba(26,26,26,0.15)', borderRadius: '6px', color: '#1A1A1A', fontSize: '12px' }} />
                <Legend />
                <Bar dataKey="nitrogen" name={language === 'mr' ? 'नायट्रोजन (N)' : language === 'hi' ? 'नाइट्रोजन (N)' : 'Nitrogen (N)'} fill="#507D2A" radius={[2, 2, 0, 0]} />
                <Bar dataKey="phosphorus" name={language === 'mr' ? 'फॉस्फरस (P)' : language === 'hi' ? 'फास्फोरस (P)' : 'Phosphorus (P)'} fill="#8AA382" radius={[2, 2, 0, 0]} />
                <Bar dataKey="potassium" name={language === 'mr' ? 'पोटॅश (K)' : language === 'hi' ? 'पोटाश (K)' : 'Potassium (K)'} fill="#C28E5C" radius={[2, 2, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

      </div>
    </section>
  );
};

