import React, { useState } from 'react';
import { ShieldAlert, Sun, CloudRain, Wind, Check, Bell, AlertCircle, Droplets } from 'lucide-react';
import { FarmAlert, SensorData } from '../types';
import { sampleAlertsList } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

interface AlertsAndWeatherProps {
  sensorData: SensorData;
}

export const AlertsAndWeather: React.FC<AlertsAndWeatherProps> = ({ sensorData }) => {
  const { language, trans } = useLanguage();
  const [readState, setReadState] = useState<Record<string, boolean>>({
    'a-1': false,
    'a-2': false,
    'a-3': true,
    'a-4': true,
  });
  const [alertFilter, setAlertFilter] = useState<'all' | 'unread' | 'critical'>('all');

  const getLocalizedAlerts = (): FarmAlert[] => [
    {
      id: 'a-1',
      type: 'moisture',
      severity: 'info',
      title: language === 'mr' ? 'मातीतील ओलावा स्थिर आहे' : language === 'hi' ? 'मिट्टी में नमी स्थिर है' : 'Moisture Level Stable',
      message: language === 'mr' 
        ? `मातीतील ओलावा सध्या ${sensorData.soilMoisture}%. पिकासाठी ही योग्य पातळी (५५% - ७०%) आहे.` 
        : language === 'hi' 
        ? `मिट्टी की नमी वर्तमान में ${sensorData.soilMoisture}%। यह अनुकूल स्तर (55% - 70%) में है।` 
        : `Soil moisture currently at ${sensorData.soilMoisture}%. Within optimal target zone (55% - 70%).`,
      timestamp: language === 'mr' ? '१० मिनिटांपूर्वी' : language === 'hi' ? '10 मिनट पहले' : '10 mins ago',
      read: readState['a-1'] ?? false,
    },
    {
      id: 'a-2',
      type: 'rain',
      severity: 'info',
      title: language === 'mr' ? 'पावसाचा अंदाज सूचना' : language === 'hi' ? 'बारिश का पूर्वानुमान' : 'Rain Forecast Alert',
      message: language === 'mr' 
        ? 'पुढील १२ तासांत ३५% पावसाची शक्यता आहे. स्वयंचलित सिंचन स्टँडबाय वर ठेवले आहे.' 
        : language === 'hi' 
        ? 'अगले 12 घंटों में 35% बारिश की संभावना। सिंचाई प्रणाली तैयार स्थिति में है।' 
        : 'Light shower probability 35% in next 12 hours. Auto-irrigation on standby.',
      timestamp: language === 'mr' ? '१ तासापूर्वी' : language === 'hi' ? '1 घंटा पहले' : '1 hour ago',
      read: readState['a-2'] ?? false,
    },
    {
      id: 'a-3',
      type: 'temp',
      severity: 'warning',
      title: language === 'mr' ? 'दुपारचे तापमान जास्त आहे' : language === 'hi' ? 'हवा का तापमान अधिक है' : 'Warm Ambient Air Temperature',
      message: language === 'mr' 
        ? `हवेचे तापमान ${sensorData.airTemp}°C वर पोहोचले आहे. मातीतील बाष्पीभवनावर लक्ष ठेवा.` 
        : language === 'hi' 
        ? `हवा का तापमान ${sensorData.airTemp}°C तक पहुँच गया है। मिट्टी की नमी पर नज़र रखें।` 
        : `Air temp reached ${sensorData.airTemp}°C. Monitor soil evaporation rate.`,
      timestamp: language === 'mr' ? '२ तासांपूर्वी' : language === 'hi' ? '2 घंटे पहले' : '2 hours ago',
      read: readState['a-3'] ?? true,
    },
    {
      id: 'a-4',
      type: 'soil',
      severity: 'success',
      title: language === 'mr' ? 'जमीन आरोग्य गुण उत्तम' : language === 'hi' ? 'मृदा स्वास्थ्य स्कोर उत्तम' : 'Soil Health Score Good',
      message: language === 'mr' 
        ? 'एकूण माती आरोग्य निर्देशांक ८२/१०० (योग्य पोषण समतोल) मोजला गेला आहे.' 
        : language === 'hi' 
        ? 'कुल मृदा स्वास्थ्य सूचकांक 82/100 (उत्तम पोषण संतुलन) मापा गया है।' 
        : 'Overall Soil Health Index calculated at 82/100 (Optimal Nutrient Balance).',
      timestamp: language === 'mr' ? '४ तासांपूर्वी' : language === 'hi' ? '4 घंटे पहले' : '4 hours ago',
      read: readState['a-4'] ?? true,
    },
  ];

  const alerts = getLocalizedAlerts();

  const toggleReadStatus = (id: string) => {
    setReadState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const markAllRead = () => {
    setReadState({
      'a-1': true,
      'a-2': true,
      'a-3': true,
      'a-4': true,
    });
  };

  const filteredAlerts = alerts.filter((a) => {
    if (alertFilter === 'unread') return !a.read;
    if (alertFilter === 'critical') return a.severity === 'critical' || a.severity === 'warning';
    return true;
  });

  return (
    <section id="alerts" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{trans.alertsBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.alertsTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base">
            {trans.alertsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Weather Widget Card */}
          <div className="lg:col-span-5 bg-white rounded-md p-6 border border-[#1A1A1A]/10 shadow-2xs space-y-6">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
              <div className="flex items-center space-x-2">
                <Sun className="w-5 h-5 text-[#507D2A]" />
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">{trans.weatherTitle}</h3>
              </div>
              <span className="text-[10px] text-[#507D2A] bg-[#F4F5EE] px-2.5 py-1 rounded border border-[#507D2A]/20 font-mono font-bold uppercase">
                AgriWeather
              </span>
            </div>

            {/* Main Weather Metric */}
            <div className="flex items-center justify-between bg-[#F4F5EE] p-5 rounded-md border border-[#1A1A1A]/10">
              <div>
                <span className="text-4xl font-serif font-bold text-[#1A1A1A]">{sensorData.airTemp}°C</span>
                <span className="text-xs text-[#4A4A4A] block mt-1 font-medium">
                  {language === 'mr' ? 'अंशतः ढगाळ / सौम्य ऊन' : language === 'hi' ? 'आंशिक बादल / हल्की धूप' : 'Partly Cloudy / Mild Heat'}
                </span>
              </div>
              <div className="text-right space-y-1 text-xs">
                <div className="text-[#1A1A1A] flex items-center justify-end gap-1">
                  <Droplets className="w-3.5 h-3.5 text-[#507D2A]" />
                  <span>{trans.weatherHumidity}: {sensorData.humidity}%</span>
                </div>
                <div className="text-[#1A1A1A] flex items-center justify-end gap-1">
                  <CloudRain className="w-3.5 h-3.5 text-[#507D2A]" />
                  <span>{trans.weatherRainProb}: 35%</span>
                </div>
                <div className="text-[#1A1A1A] flex items-center justify-end gap-1">
                  <Wind className="w-3.5 h-3.5 text-[#4A4A4A]" />
                  <span>{trans.weatherWind}: 14 km/h</span>
                </div>
              </div>
            </div>

            {/* 3-Day Forecast Strip */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#4A4A4A] uppercase tracking-wider block">
                {trans.weatherOutlook}:
              </span>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10">
                  <span className="text-[#4A4A4A] block font-medium">
                    {language === 'mr' ? 'आज' : language === 'hi' ? 'आज' : 'Today'}
                  </span>
                  <Sun className="w-5 h-5 text-[#507D2A] mx-auto my-1" />
                  <span className="font-bold text-[#1A1A1A]">29°C</span>
                  <span className="text-[10px] text-[#4A4A4A] block">
                    {language === 'mr' ? 'कोरडे' : language === 'hi' ? 'शुष्क' : 'Dry'}
                  </span>
                </div>
                <div className="bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10">
                  <span className="text-[#4A4A4A] block font-medium">
                    {language === 'mr' ? 'उद्या' : language === 'hi' ? 'कल' : 'Tomorrow'}
                  </span>
                  <CloudRain className="w-5 h-5 text-[#507D2A] mx-auto my-1" />
                  <span className="font-bold text-[#1A1A1A]">26°C</span>
                  <span className="text-[10px] text-[#507D2A] block font-semibold">
                    {language === 'mr' ? 'हलका पाऊस' : language === 'hi' ? 'हल्की बारिश' : 'Light Rain'}
                  </span>
                </div>
                <div className="bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10">
                  <span className="text-[#4A4A4A] block font-medium">
                    {language === 'mr' ? 'परवा' : language === 'hi' ? 'परसों' : 'Day After'}
                  </span>
                  <Sun className="w-5 h-5 text-[#507D2A] mx-auto my-1" />
                  <span className="font-bold text-[#1A1A1A]">28°C</span>
                  <span className="text-[10px] text-[#4A4A4A] block">
                    {language === 'mr' ? 'सूर्यप्रकाश' : language === 'hi' ? 'धूप' : 'Sunny'}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Farm Alert Feed Card */}
          <div className="lg:col-span-7 bg-white rounded-md p-6 border border-[#1A1A1A]/10 shadow-2xs space-y-6">
            
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-4">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-[#507D2A]" />
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">{trans.alertsNotifications}</h3>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <div className="bg-[#F4F5EE] p-1 rounded-md border border-[#1A1A1A]/10 flex space-x-1">
                  <button
                    onClick={() => setAlertFilter('all')}
                    className={`px-3 py-1 rounded-md font-semibold uppercase text-[10px] tracking-wider transition-colors ${
                      alertFilter === 'all' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {trans.alertsAll}
                  </button>
                  <button
                    onClick={() => setAlertFilter('unread')}
                    className={`px-3 py-1 rounded-md font-semibold uppercase text-[10px] tracking-wider transition-colors ${
                      alertFilter === 'unread' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {trans.alertsUnread}
                  </button>
                  <button
                    onClick={() => setAlertFilter('critical')}
                    className={`px-3 py-1 rounded-md font-semibold uppercase text-[10px] tracking-wider transition-colors ${
                      alertFilter === 'critical' ? 'bg-[#507D2A] text-[#FDFCF7]' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {trans.alertsCritical}
                  </button>
                </div>

                <button
                  onClick={markAllRead}
                  className="px-3 py-1.5 bg-[#F4F5EE] hover:bg-[#507D2A] hover:text-[#FDFCF7] text-[#1A1A1A] rounded-md border border-[#1A1A1A]/10 text-xs font-semibold uppercase tracking-wider text-[10px] transition-all"
                >
                  {trans.alertsMarkAllRead}
                </button>
              </div>
            </div>

            {/* Alert Items Feed */}
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {filteredAlerts.length > 0 ? (
                filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-md border transition-all flex items-start justify-between gap-3 ${
                      alert.read ? 'bg-[#F4F5EE]/50 border-[#1A1A1A]/10 opacity-75' : 'bg-[#F4F5EE] border-[#1A1A1A]/15 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-md bg-white border border-[#1A1A1A]/10 shrink-0">
                        {alert.severity === 'warning' ? (
                          <AlertCircle className="w-5 h-5 text-[#507D2A]" />
                        ) : alert.severity === 'success' ? (
                          <Check className="w-5 h-5 text-[#507D2A]" />
                        ) : (
                          <Bell className="w-5 h-5 text-[#507D2A]" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xs font-bold text-[#1A1A1A]">{alert.title}</h4>
                          <span className="text-[10px] text-[#4A4A4A] font-mono">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs text-[#4A4A4A] mt-1">{alert.message}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleReadStatus(alert.id)}
                      className="text-[10px] text-[#507D2A] hover:underline shrink-0 font-bold uppercase tracking-wider"
                    >
                      {alert.read 
                        ? (language === 'mr' ? 'न वाचलेले करा' : language === 'hi' ? 'अपठित करें' : 'Mark Unread') 
                        : (language === 'mr' ? 'वाचले म्हणून चिन्हांकित करा' : language === 'hi' ? 'पढ़ा हुआ चिह्नित करें' : 'Mark Read')}
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-xs text-[#4A4A4A]">
                  {trans.alertsNoAlerts}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

