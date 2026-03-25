
import React, { useState } from 'react';
import { AgeTier, Theme, BookConfig, BookHistory, UIThemeStyle, Notification } from '../types';
import { THEMES, BORDER_STYLES, FONT_STYLES, EDGE_STYLES } from '../constants';
import { Settings, BookOpen, Layers, History, ChevronRight, Zap, RefreshCw, Bell, ChevronLeft, FastForward, Palette, Type, Box } from 'lucide-react';

interface SidebarProps {
  config: BookConfig;
  updateConfig: (updates: Partial<BookConfig>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  history: BookHistory[];
  onLoadHistory: (hist: BookHistory) => void;
  onClearHistory: () => void;
  notifications: Notification[];
  clearNotifications: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
  isHighSpeed: boolean;
  setIsHighSpeed: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  config, updateConfig, onGenerate, isGenerating, history, onLoadHistory, onClearHistory, 
  notifications, clearNotifications, isCollapsed, setIsCollapsed, isHighSpeed, setIsHighSpeed 
}) => {
  const [activeTab, setActiveTab] = useState<'build' | 'history'>('build');

  return (
    <div className={`sidebar-transition fixed inset-y-0 left-0 bg-white border-r border-slate-200 flex flex-col no-print shadow-2xl z-[100] overflow-hidden ${isCollapsed ? '-translate-x-full' : 'translate-x-0'} w-96`}>
      {/* External Arrow for Re-opening */}
      {isCollapsed && (
        <button 
          onClick={() => setIsCollapsed(false)}
          className="fixed top-1/2 left-0 -translate-y-1/2 w-12 h-24 bg-indigo-600 text-white rounded-r-3xl shadow-2xl flex items-center justify-center transition-all hover:w-16 z-[110] border-2 border-white border-l-0"
        >
          <ChevronRight size={28} />
        </button>
      )}

      {/* Internal Toggle Header */}
      <div className="flex justify-between items-center p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3">
            <Layers className="text-white w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">KDP Studio</h1>
        </div>
        <button 
          onClick={() => setIsCollapsed(true)}
          className="p-3 bg-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="flex p-4 gap-2 bg-slate-50 border-b border-slate-100">
        <button onClick={() => setActiveTab('build')} className={`flex-1 py-3 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'build' ? 'bg-white shadow-lg text-indigo-600' : 'text-slate-400'}`}>Design Hub</button>
        <button onClick={() => setActiveTab('history')} className={`flex-1 py-3 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'history' ? 'bg-white shadow-lg text-indigo-600' : 'text-slate-400'}`}>Archives</button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10 bg-white">
        {activeTab === 'build' ? (
          <>
            <section className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="flex items-center gap-3">
                  <FastForward size={20} className="text-indigo-600" />
                  <label className="text-[11px] font-black text-indigo-900 uppercase tracking-widest">10x High-Speed Engine</label>
                </div>
                <button 
                  onClick={() => setIsHighSpeed(!isHighSpeed)}
                  className={`w-12 h-6 rounded-full transition-all relative flex items-center ${isHighSpeed ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute transition-all ${isHighSpeed ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </section>

            {/* Themes Listing */}
            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Palette size={16} /> Theme Selection
              </label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {THEMES.map(t => (
                  <button 
                    key={t}
                    onClick={() => updateConfig({ theme: t as Theme })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.theme === t ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <span className="text-[11px] font-bold">{t}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Age Tiers Listing */}
            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Settings size={16} /> Age Group
              </label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {Object.values(AgeTier).map(t => (
                  <button 
                    key={t}
                    onClick={() => updateConfig({ ageTier: t as AgeTier })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.ageTier === t ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <span className="text-[11px] font-bold">Grade {t}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Typography with Preview Elements */}
            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Type size={16} /> Font Options
              </label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {FONT_STYLES.map(f => (
                  <button 
                    key={f.id}
                    onClick={() => updateConfig({ customFont: f.id })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.customFont === f.id ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <span className="text-[11px] font-bold">{f.name}</span>
                    <span className="text-lg" style={{ fontFamily: f.id }}>Abc</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Border & Edge - Listing Format */}
            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Layers size={16} /> Border Options
              </label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {BORDER_STYLES.map(b => (
                  <button 
                    key={b.id}
                    onClick={() => updateConfig({ customBorder: b.id })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.customBorder === b.id ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{b.icon}</span>
                      <span className="text-[11px] font-bold">{b.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Box size={16} /> Page Edges
              </label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {EDGE_STYLES.map(e => (
                  <button 
                    key={e.id}
                    onClick={() => updateConfig({ edgeStyle: e.id })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.edgeStyle === e.id ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{e.icon}</span>
                      <span className="text-[11px] font-bold">{e.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <BookOpen size={16} /> Volume Size (Page Size)
              </label>
              <div className="grid grid-cols-1 gap-1.5 p-1 bg-slate-50 rounded-2xl border border-slate-200">
                {(['A4', '8.5x11'] as const).map(f => (
                  <button 
                    key={f}
                    onClick={() => updateConfig({ format: f })}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${config.format === f ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50 text-slate-600'}`}
                  >
                    <span className="text-[11px] font-bold">{f} Format</span>
                  </button>
                ))}
              </div>
              
              <div className="bg-slate-900 p-6 rounded-3xl text-white">
                <p className="text-[9px] font-black uppercase opacity-60 mb-2">Number of Sheets</p>
                <input 
                  type="number" 
                  value={config.length} 
                  onChange={(e) => updateConfig({ length: Math.min(20, Math.max(1, parseInt(e.target.value) || 1)) })}
                  className="bg-transparent text-4xl font-black outline-none w-full" 
                />
              </div>
            </section>

          </>
        ) : (
          <div className="space-y-4">
            {history.map(item => (
              <button key={item.id} onClick={() => onLoadHistory(item)} className="w-full text-left p-5 rounded-3xl border border-slate-100 hover:bg-indigo-50 transition-all flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black uppercase tracking-tight">{item.config.theme}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{item.config.length} Sheets Generated</p>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-8 border-t border-slate-100 bg-white">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl disabled:bg-slate-200 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
        >
          {isGenerating ? <RefreshCw className="animate-spin" size={20} /> : <Zap size={20} fill="white" />}
          {isHighSpeed ? 'Launch Ultra Synthesis' : 'Generate Project'}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
