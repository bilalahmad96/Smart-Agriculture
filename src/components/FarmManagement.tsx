import React, { useState } from 'react';
import { Plus, MapPin, CheckCircle2, Trash2 } from 'lucide-react';
import { FarmField } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface FarmManagementProps {
  fields: FarmField[];
  setFields: React.Dispatch<React.SetStateAction<FarmField[]>>;
  activeFieldId: string;
  setActiveFieldId: (id: string) => void;
}

export const FarmManagement: React.FC<FarmManagementProps> = ({
  fields,
  setFields,
  activeFieldId,
  setActiveFieldId,
}) => {
  const { language, trans } = useLanguage();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newField, setNewField] = useState({
    name: '',
    crop: language === 'mr' ? 'गहू' : language === 'hi' ? 'गेहूं' : 'Wheat',
    variety: '',
    plantingDate: new Date().toISOString().split('T')[0],
    soilType: language === 'mr' ? 'काळी कसदार माती' : language === 'hi' ? 'दोमट मिट्टी' : 'Loamy Soil',
    areaAcres: 2.5,
    irrigationType: language === 'mr' ? 'ठिबक सिंचन' : language === 'hi' ? 'ड्रिप सिंचाई' : 'Drip System',
    sensorDeviceId: 'ESP32-NODE-04',
  });

  const handleAddField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newField.name) return;

    const created: FarmField = {
      id: `field-${Date.now()}`,
      name: newField.name,
      crop: newField.crop,
      variety: newField.variety || (language === 'mr' ? 'हायब्रिड सुधारित' : language === 'hi' ? 'उन्नत हाइब्रिड' : 'Hybrid Standard'),
      plantingDate: newField.plantingDate,
      soilType: newField.soilType,
      areaAcres: Number(newField.areaAcres),
      irrigationType: newField.irrigationType,
      sensorDeviceId: newField.sensorDeviceId,
      status: 'Healthy',
    };

    setFields([...fields, created]);
    setActiveFieldId(created.id);
    setShowAddModal(false);
    setNewField({
      name: '',
      crop: language === 'mr' ? 'गहू' : language === 'hi' ? 'गेहूं' : 'Wheat',
      variety: '',
      plantingDate: new Date().toISOString().split('T')[0],
      soilType: language === 'mr' ? 'काळी कसदार माती' : language === 'hi' ? 'दोमट मिट्टी' : 'Loamy Soil',
      areaAcres: 2.5,
      irrigationType: language === 'mr' ? 'ठिबक सिंचन' : language === 'hi' ? 'ड्रिप सिंचाई' : 'Drip System',
      sensorDeviceId: 'ESP32-NODE-04',
    });
  };

  const handleDeleteField = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (fields.length <= 1) return;
    setFields((prev) => prev.filter((f) => f.id !== id));
    if (activeFieldId === id) {
      setActiveFieldId(fields.find((f) => f.id !== id)?.id || fields[0].id);
    }
  };

  const getLocalizedField = (field: FarmField) => {
    if (field.id === 'f-01') {
      return {
        ...field,
        name: language === 'mr' ? 'उत्तर प्लॉट (शेत १ - गहू)' : language === 'hi' ? 'उत्तर प्लॉट (खेत 1 - गेहूं)' : field.name,
        crop: language === 'mr' ? 'गहू' : language === 'hi' ? 'गेहूं' : 'Wheat',
        variety: language === 'mr' ? 'एचडी २९६७ अधिक उत्पादन' : language === 'hi' ? 'एचडी 2967 अधिक उपज' : field.variety,
        soilType: language === 'mr' ? 'काळी कसदार माती' : language === 'hi' ? 'दोमट उपजाऊ मिट्टी' : field.soilType,
        irrigationType: language === 'mr' ? 'स्मार्ट ठिबक सिंचन' : language === 'hi' ? 'स्मार्ट ड्रिप सिंचाई' : field.irrigationType,
      };
    }
    if (field.id === 'f-02') {
      return {
        ...field,
        name: language === 'mr' ? 'पूर्व विभाग (शेत २ - टोमॅटो)' : language === 'hi' ? 'पूर्व विभाग (खेत 2 - टमाटर)' : field.name,
        crop: language === 'mr' ? 'टोमॅटो' : language === 'hi' ? 'टमाटर' : 'Tomatoes',
        variety: language === 'mr' ? 'रोमा व्हीएफ हायब्रिड' : language === 'hi' ? 'रोमा वीएफ हाइब्रिड' : field.variety,
        soilType: language === 'mr' ? 'रेताड पोयटा माती' : language === 'hi' ? 'बलुई दोमट मिट्टी' : field.soilType,
        irrigationType: language === 'mr' ? 'मायक्रो स्प्रिंकलर' : language === 'hi' ? 'माइक्रो स्प्रिंकलर' : field.irrigationType,
      };
    }
    if (field.id === 'f-03') {
      return {
        ...field,
        name: language === 'mr' ? 'दक्षिण वावर (शेत ३ - मका)' : language === 'hi' ? 'दक्षिण भाग (खेत 3 - मक्का)' : field.name,
        crop: language === 'mr' ? 'मका' : language === 'hi' ? 'मक्का' : 'Maize',
        variety: language === 'mr' ? 'पायोनियर ३०V९२' : language === 'hi' ? 'पायनियर 30V92' : field.variety,
        soilType: language === 'mr' ? 'काळी चिकण माती' : language === 'hi' ? 'चिकनी दोमट मिट्टी' : field.soilType,
        irrigationType: language === 'mr' ? 'पाट पाणी सिंचन' : language === 'hi' ? 'नाली सिंचाई' : field.irrigationType,
      };
    }
    return field;
  };

  return (
    <section id="farms" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
              <MapPin className="w-3.5 h-3.5 text-[#507D2A]" />
              <span>{trans.farmsBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              {trans.farmsTitle}
            </h2>
            <p className="text-[#4A4A4A] text-sm mt-1">
              {trans.farmsSubtitle}
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-3 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] font-bold text-xs uppercase tracking-[0.15em] rounded-md shadow-2xs flex items-center space-x-2 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{trans.farmsAddNewBtn}</span>
          </button>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((f) => {
            const field = getLocalizedField(f);
            const isActive = activeFieldId === field.id;
            return (
              <div
                key={field.id}
                onClick={() => setActiveFieldId(field.id)}
                className={`cursor-pointer rounded-md p-6 border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-[#507D2A] shadow-2xs ring-1 ring-[#507D2A]'
                    : 'bg-white border-[#1A1A1A]/10 hover:border-[#507D2A]/50 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-[#507D2A] font-bold uppercase">{field.sensorDeviceId}</span>
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded text-[9px] uppercase font-bold bg-[#F4F5EE] text-[#507D2A] border border-[#507D2A]/20">
                        {field.status === 'Healthy' 
                          ? (language === 'mr' ? 'उत्तम / निरोगी' : language === 'hi' ? 'स्वस्थ' : 'Healthy')
                          : (language === 'mr' ? 'पाण्याची गरज' : language === 'hi' ? 'सिंचाई आवश्यक' : 'Needs Irrigation')}
                      </span>
                      {fields.length > 1 && (
                        <button
                          onClick={(e) => handleDeleteField(field.id, e)}
                          className="text-[#4A4A4A] hover:text-red-600 p-1"
                          title="Delete field plot"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-1">{field.name}</h3>
                  <p className="text-xs text-[#507D2A] font-bold mb-4">
                    {field.crop} • {field.variety}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10">
                    <div>
                      <span className="text-[#4A4A4A] block text-[10px]">{trans.farmsArea}</span>
                      <span className="font-bold text-[#1A1A1A]">{field.areaAcres} {trans.farmsAcres}</span>
                    </div>
                    <div>
                      <span className="text-[#4A4A4A] block text-[10px]">{trans.farmsSoilType}</span>
                      <span className="font-bold text-[#1A1A1A]">{field.soilType}</span>
                    </div>
                    <div>
                      <span className="text-[#4A4A4A] block text-[10px]">{trans.farmsIrrigation}</span>
                      <span className="font-bold text-[#507D2A]">{field.irrigationType}</span>
                    </div>
                    <div>
                      <span className="text-[#4A4A4A] block text-[10px]">{trans.farmsSownDate}</span>
                      <span className="font-bold text-[#1A1A1A]">{field.plantingDate}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs">
                  <span className="text-[#4A4A4A] text-[11px]">{trans.farmsClickToLoad}</span>
                  {isActive && <CheckCircle2 className="w-4 h-4 text-[#507D2A]" />}
                </div>

              </div>
            );
          })}
        </div>

        {/* Add Field Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-[#1A1A1A]/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white border border-[#1A1A1A]/20 rounded-md p-6 sm:p-8 max-w-lg w-full shadow-md space-y-6">
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">{trans.farmsModalTitle}</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-[#4A4A4A] hover:text-[#1A1A1A] text-xs font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddField} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsPlotName}</label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'mr' ? 'उदा. विहीर शेत / मळा' : language === 'hi' ? 'उदा. कुआं खेत / बगीचा' : 'e.g. West Orchard Plot'}
                    value={newField.name}
                    onChange={(e) => setNewField({ ...newField, name: e.target.value })}
                    className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsCropType}</label>
                    <input
                      type="text"
                      value={newField.crop}
                      onChange={(e) => setNewField({ ...newField, crop: e.target.value })}
                      className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsCropVariety}</label>
                    <input
                      type="text"
                      placeholder={language === 'mr' ? 'उदा. लोकवन / संकरित' : language === 'hi' ? 'उदा. लोकवन / हाइब्रिड' : 'e.g. Hybrid V2'}
                      value={newField.variety}
                      onChange={(e) => setNewField({ ...newField, variety: e.target.value })}
                      className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsArea} ({trans.farmsAcres})</label>
                    <input
                      type="number"
                      step="0.5"
                      value={newField.areaAcres}
                      onChange={(e) => setNewField({ ...newField, areaAcres: parseFloat(e.target.value) })}
                      className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsSoilType}</label>
                    <input
                      type="text"
                      value={newField.soilType}
                      onChange={(e) => setNewField({ ...newField, soilType: e.target.value })}
                      className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#4A4A4A] mb-1 font-medium">{trans.farmsEsp32NodeId}</label>
                  <input
                    type="text"
                    value={newField.sensorDeviceId}
                    onChange={(e) => setNewField({ ...newField, sensorDeviceId: e.target.value })}
                    className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 bg-[#F4F5EE] text-[#1A1A1A] font-bold rounded-md uppercase tracking-wider text-[11px]"
                  >
                    {trans.farmsCancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#507D2A] text-[#FDFCF7] font-bold rounded-md uppercase tracking-wider text-[11px] shadow-2xs"
                  >
                    {trans.farmsSavePlot}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

