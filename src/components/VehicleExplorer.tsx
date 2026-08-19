import React, { useState } from 'react';
import { Search, Car, Bus, Truck, Wrench, Shield, Zap, Info, Filter, Sparkles } from 'lucide-react';
import { VEHICLE_PARTS } from '../data/partsData';
import { VehicleCategory, Language, VehiclePart } from '../types';

interface VehicleExplorerProps {
  language: Language;
  isDarkMode?: boolean;
}

export const VehicleExplorer: React.FC<VehicleExplorerProps> = ({ language, isDarkMode = true }) => {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('automobile');
  const [systemFilter, setSystemFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPartModal, setSelectedPartModal] = useState<VehiclePart | null>(null);

  const categories = [
    { id: 'automobile', nameAm: 'አውቶሞቢል (Sedan/SUV)', nameEn: 'Automobile (Sedan/SUV)', icon: Car },
    { id: 'bus', nameAm: 'የሕዝብ ማጓጓዣ አውቶቡስ', nameEn: 'Public Transport (Bus)', icon: Bus },
    { id: 'pickup', nameAm: 'ንግድ ፒክአፕ (Commercial)', nameEn: 'Commercial Pickup', icon: Truck },
    { id: 'truck', nameAm: 'ከባድ የጭነት መኪና (Heavy Freight)', nameEn: 'Heavy Freight Truck', icon: Wrench },
  ];

  const filteredParts = VEHICLE_PARTS.filter(part => {
    const matchesCategory = part.category === selectedCategory;
    const matchesSystem = systemFilter === 'all' || part.system === systemFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      part.nameEn.toLowerCase().includes(query) ||
      part.nameIt.toLowerCase().includes(query) ||
      part.nameAm.includes(query) ||
      part.descriptionAm.includes(query);

    return matchesCategory && matchesSystem && matchesSearch;
  });

  return (
    <section id="explorer" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${
          isDarkMode
            ? 'bg-slate-900 border-emerald-500/40 text-emerald-400'
            : 'bg-lime-500/20 border-lime-600/40 text-[#78350f]'
        }`}>
          <Sparkles className={`w-4 h-4 ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`} />
          <span>{language === 'am' ? 'የመኪና ክፍሎችና የቃላት መዝገብ' : 'Trilingual Vehicle Parts Glossary'}</span>
        </div>
        
        <h2 className={`text-3xl sm:text-5xl font-black tracking-tight ${
          isDarkMode ? 'text-white' : 'text-[#3b1a08]'
        }`}>
          {language === 'am' ? 'የተሽከርካሪ ክፍሎች ምስላዊ ማብራሪያ' : 'Interactive Visual Part Glossary'}
        </h2>
        
        <p className={`text-base ${isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}`}>
          {language === 'am'
            ? 'በኢትዮጵያ በስፋት የሚነገሩትን የኢጣሊያኛ የሙያ ቃላት (loanwords)፣ የእንግሊዝኛ እና የአማርኛ መጠሪያዎችን ከተግባራዊ ማብራሪያ ጋር ይማሩ።'
            : 'Explore vehicle components labeled simultaneously in English, Italian loanwords used in Ethiopia, and Amharic with maintenance insights.'}
        </p>
      </div>

      {/* 1. Vehicle Category Switcher Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as VehicleCategory);
                setSystemFilter('all');
              }}
              className={`p-4 rounded-xl border font-bold text-left transition-all flex flex-col sm:flex-row items-center sm:items-start gap-3 ${
                isSelected
                  ? isDarkMode
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/50 scale-[1.02]'
                    : 'bg-[#78350f] text-white border-lime-500 shadow-lg shadow-amber-950/20 scale-[1.02]'
                  : isDarkMode
                    ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-emerald-500/50 hover:bg-slate-800'
                    : 'bg-white border-[#78350f]/20 text-[#5c280b] hover:border-lime-600 hover:bg-[#faf6f0]'
              }`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${
                isSelected 
                  ? 'bg-black/30 text-white' 
                  : isDarkMode ? 'bg-slate-800 text-emerald-400' : 'bg-lime-500/20 text-[#78350f]'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm line-clamp-1">{language === 'am' ? cat.nameAm : cat.nameEn}</p>
                <p className="text-[11px] opacity-80 font-normal">{cat.id.toUpperCase()}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. Filters & Search Bar */}
      <div className={`flex flex-col md:flex-row items-center justify-between gap-4 mb-8 p-4 rounded-xl border ${
        isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-[#78350f]/20 shadow-sm'
      }`}>
        
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
            isDarkMode ? 'text-slate-400' : 'text-[#78350f]/60'
          }`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'am' ? 'ክፍሎችን ይፈልጉ (ምሳሌ፡ ራዲያተር፣ ፒስተን)...' : 'Search parts (e.g., Radiator, Piston, Differential)...'}
            className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm focus:outline-none ${
              isDarkMode
                ? 'bg-slate-950 border border-slate-700 text-white focus:border-emerald-500 placeholder-slate-500'
                : 'bg-[#faf6f0] border border-[#78350f]/30 text-[#451a03] focus:border-lime-600 placeholder-[#78350f]/50'
            }`}
          />
        </div>

        {/* Mechanical System Filter */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <Filter className={`w-4 h-4 shrink-0 ${isDarkMode ? 'text-emerald-400' : 'text-lime-700'}`} />
          <span className={`text-xs font-semibold uppercase shrink-0 ${isDarkMode ? 'text-slate-400' : 'text-[#78350f]'}`}>System:</span>
          {['all', 'engine', 'braking', 'transmission', 'suspension', 'electrical', 'body'].map((sys) => (
            <button
              key={sys}
              onClick={() => setSystemFilter(sys)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase whitespace-nowrap transition-all ${
                systemFilter === sys
                  ? isDarkMode
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-lime-500 text-[#1c2e05] shadow-sm font-extrabold'
                  : isDarkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-[#faf6f0] text-[#5c280b] hover:bg-[#f5eeeb]'
              }`}
            >
              {sys}
            </button>
          ))}
        </div>

      </div>

      {/* 3. Parts Gallery Grid */}
      {filteredParts.length === 0 ? (
        <div className={`text-center py-16 rounded-2xl border border-dashed ${
          isDarkMode ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-white border-[#78350f]/20 text-[#78350f]'
        }`}>
          <p className="text-base">
            {language === 'am' ? 'ምንም አይነት የተሽከርካሪ ክፍል አልተገኘም።' : 'No vehicle components match your filter criteria.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredParts.map((part) => (
            <div
              key={part.id}
              onClick={() => setSelectedPartModal(part)}
              className={`group rounded-2xl border overflow-hidden shadow-lg transition-all cursor-pointer flex flex-col justify-between ${
                isDarkMode
                  ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/70 hover:shadow-emerald-950/40'
                  : 'bg-white border-[#78350f]/20 hover:border-lime-600 hover:shadow-amber-900/10'
              }`}
            >
              {/* Image Header with Tag */}
              <div className="relative h-48 overflow-hidden bg-black">
                <img
                  src={part.imageUrl}
                  alt={part.nameEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide backdrop-blur-md border ${
                  isDarkMode
                    ? 'bg-black/80 text-emerald-400 border-emerald-800/60'
                    : 'bg-white/90 text-[#78350f] border-lime-600/60'
                }`}>
                  {part.system}
                </span>

                {/* Italian Loanword Badge */}
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-amber-950/90 text-amber-300 border border-amber-600/60 text-xs font-serif italic font-bold">
                  IT: {part.nameIt}
                </span>
              </div>

              {/* Card Body - Trilingual Nomenclature */}
              <div className="p-5 space-y-3">
                <div className={`border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-[#78350f]/15'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-xl font-bold transition-colors ${
                      isDarkMode ? 'text-white group-hover:text-emerald-400' : 'text-[#3b1a08] group-hover:text-lime-700'
                    }`}>
                      {part.nameAm}
                    </h3>
                    <span className={`text-xs font-mono font-medium ${isDarkMode ? 'text-slate-400' : 'text-[#78350f]/70'}`}>
                      {part.nameEn}
                    </span>
                  </div>
                </div>

                <p className={`text-xs line-clamp-2 leading-relaxed ${
                  isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'
                }`}>
                  {language === 'am' ? part.descriptionAm : part.descriptionEn}
                </p>

                {part.maintenanceTipAm && (
                  <div className={`p-2.5 rounded-lg border text-[11px] flex items-start gap-2 ${
                    isDarkMode
                      ? 'bg-emerald-950/30 border-emerald-900/40 text-emerald-300'
                      : 'bg-lime-50 border-lime-200 text-[#451a03]'
                  }`}>
                    <Info className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isDarkMode ? 'text-emerald-400' : 'text-lime-700'}`} />
                    <span className="line-clamp-1">{part.maintenanceTipAm}</span>
                  </div>
                )}
              </div>

              <div className={`px-5 py-3 border-t text-right ${
                isDarkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-[#faf6f0] border-[#78350f]/15'
              }`}>
                <span className={`text-xs font-semibold group-hover:underline ${
                  isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'
                }`}>
                  {language === 'am' ? 'ሙሉ ማብራሪያ ይመልከቱ →' : 'View Detailed Specs →'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Part Detail Modal */}
      {selectedPartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className={`rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border ${
            isDarkMode
              ? 'bg-slate-900 border-emerald-500/50 text-white'
              : 'bg-white border-[#78350f]/30 text-[#451a03]'
          }`}>
            
            <button
              onClick={() => setSelectedPartModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-slate-800 text-gray-300 hover:text-white transition-all text-sm font-bold"
            >
              ✕
            </button>

            <div className="h-64 rounded-xl overflow-hidden relative">
              <img
                src={selectedPartModal.imageUrl}
                alt={selectedPartModal.nameEn}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            {/* Trilingual Grid */}
            <div className={`grid grid-cols-3 gap-3 p-4 rounded-xl border text-center ${
              isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-[#faf6f0] border-[#78350f]/20'
            }`}>
              <div>
                <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-slate-400' : 'text-[#78350f]/70'}`}>Amharic (አማርኛ)</p>
                <p className={`text-lg font-bold ${isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'}`}>{selectedPartModal.nameAm}</p>
              </div>
              <div>
                <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-slate-400' : 'text-[#78350f]/70'}`}>Italian Loanword</p>
                <p className="text-lg font-bold text-amber-500 italic">{selectedPartModal.nameIt}</p>
              </div>
              <div>
                <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-slate-400' : 'text-[#78350f]/70'}`}>English Term</p>
                <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>{selectedPartModal.nameEn}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className={`font-bold text-sm uppercase tracking-wider ${
                isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'
              }`}>ተግባር እና ማብራሪያ / Function</h4>
              <p className={`text-sm leading-relaxed p-4 rounded-xl border ${
                isDarkMode
                  ? 'bg-slate-950 text-slate-200 border-slate-800'
                  : 'bg-[#faf6f0] text-[#451a03] border-[#78350f]/20'
              }`}>
                {selectedPartModal.descriptionAm}
              </p>
            </div>

            {selectedPartModal.maintenanceTipAm && (
              <div className={`p-4 rounded-xl border space-y-1 ${
                isDarkMode
                  ? 'bg-emerald-950/40 border-emerald-800/60'
                  : 'bg-lime-50 border-lime-300'
              }`}>
                <p className={`text-xs font-bold flex items-center gap-1.5 ${
                  isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'
                }`}>
                  <Shield className="w-4 h-4" />
                  <span>የጥገና እና ደህንነት ምክር / Maintenance Tip</span>
                </p>
                <p className={`text-xs ${isDarkMode ? 'text-emerald-200' : 'text-[#451a03]'}`}>{selectedPartModal.maintenanceTipAm}</p>
              </div>
            )}

            <div className="text-right pt-2">
              <button
                onClick={() => setSelectedPartModal(null)}
                className={`px-6 py-2.5 font-bold rounded-xl shadow-lg transition-all text-white ${
                  isDarkMode
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-[#78350f] hover:bg-[#5c280b]'
                }`}
              >
                ዝጋ (Close)
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
