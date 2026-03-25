
import React, { useState } from 'react';
import { ColoringPage, AgeTier, PageType, Theme, ElementLayout } from '../types';
import { Palette, RefreshCw, Maximize2, CheckSquare } from 'lucide-react';

interface PagePreviewProps {
  page: ColoringPage;
  ageTier: AgeTier;
  pageNumber: number;
  theme: Theme;
  childName?: string;
  customFont: string;
  customBorder: string;
  useBleed: boolean;
  onUpdateLayout: (pageId: string, elementKey: string, layout: Partial<ElementLayout>) => void;
  onRegenerate: (pageId: string, prompt?: string) => void;
  isThumbnail?: boolean;
}

const PagePreview: React.FC<PagePreviewProps> = ({ 
  page, pageNumber, theme, childName, customFont, customBorder, useBleed, 
  onUpdateLayout, onRegenerate, isThumbnail = false 
}) => {
  const [activeElement, setActiveElement] = useState<string | null>(null);
  const [regenInput, setRegenInput] = useState('');
  const displayName = childName || "Little Artist";

  const handleDrag = (e: React.MouseEvent, key: string) => {
    if (isThumbnail || page.isGenerating) return;
    e.preventDefault();
    e.stopPropagation();
    setActiveElement(key);

    const startX = e.clientX;
    const startY = e.clientY;
    const initial = page.layout?.[key as keyof typeof page.layout] || { x: 0, y: 0 };

    const onMove = (me: MouseEvent) => {
      onUpdateLayout(page.id, key, { x: initial.x + (me.clientX - startX), y: initial.y + (me.clientY - startY) });
    };
    const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  const handleResize = (e: React.MouseEvent, key: string) => {
    if (isThumbnail) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const initial = page.layout?.[key as keyof typeof page.layout] || { width: 400, height: 400, fontSize: 24 };

    const onMove = (me: MouseEvent) => {
      const delta = me.clientX - startX;
      if (['image', 'reference', 'hints'].includes(key)) {
        onUpdateLayout(page.id, key, { width: Math.max(50, (initial.width || 200) + delta) });
      } else {
        onUpdateLayout(page.id, key, { fontSize: Math.max(10, (initial.fontSize || 24) + delta / 5) });
      }
    };
    const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  const renderThinAdvancedBorder = () => {
    if (customBorder === 'none') return null;
    const strokeColor = "#444";
    const weight = "0.7";
    
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 210 297">
        <defs>
          <pattern id={`pat-thin-${page.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
             <circle cx="20" cy="20" r="4" fill="none" stroke={strokeColor} strokeWidth={weight} />
             <path d="M20 5 L20 15 M35 20 L25 20 M20 35 L20 25 M5 20 L15 20" fill="none" stroke={strokeColor} strokeWidth={weight} />
          </pattern>
        </defs>

        {/* Content Safety Margin Rectangle (Hidden in Print) */}
        <rect x="10" y="10" width="190" height="277" fill="none" stroke={strokeColor} strokeWidth="0.5" strokeDasharray="2,2" className="no-print opacity-20" />
        
        {/* The Creative Thin Border */}
        <rect x="8" y="8" width="194" height="281" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <rect x="8" y="8" width="194" height="12" fill={`url(#pat-thin-${page.id})`} />
        <rect x="8" y="277" width="194" height="12" fill={`url(#pat-thin-${page.id})`} />
        <rect x="8" y="8" width="12" height="281" fill={`url(#pat-thin-${page.id})`} />
        <rect x="190" y="8" width="12" height="281" fill={`url(#pat-thin-${page.id})`} />
        
        {/* Corner Artistic Touches */}
        <circle cx="8" cy="8" r="4" fill="white" stroke={strokeColor} strokeWidth="1" />
        <circle cx="202" cy="8" r="4" fill="white" stroke={strokeColor} strokeWidth="1" />
        <circle cx="8" cy="289" r="4" fill="white" stroke={strokeColor} strokeWidth="1" />
        <circle cx="202" cy="289" r="4" fill="white" stroke={strokeColor} strokeWidth="1" />
      </svg>
    );
  };

  const getElementStyle = (key: string) => {
    const l = page.layout?.[key as keyof typeof page.layout] || { x: 0, y: 0 };
    const isImage = key === 'image';
    return {
      transform: isImage 
        ? `translate(calc(-50% + ${l.x}px), calc(-50% + ${l.y}px))` 
        : `translate(${l.x}px, ${l.y}px)`,
      width: l.width ? `${l.width}px` : undefined,
      fontSize: l.fontSize ? `${l.fontSize}px` : undefined,
      cursor: isThumbnail ? 'default' : 'move',
      zIndex: activeElement === key ? 50 : 10,
    };
  };

  const ResizeHandle = ({ elementKey }: { elementKey: string }) => (
    !isThumbnail && activeElement === elementKey ? (
      <div 
        className="absolute bottom-0 right-0 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center text-white cursor-nwse-resize no-print z-[60]"
        onMouseDown={(e) => handleResize(e, elementKey)}
      >
        <Maximize2 size={10} />
      </div>
    ) : null
  );

  if (page.type === PageType.COVER) {
    return (
      <div className="relative group/page flex flex-col items-center">
        <div 
          className={`print-page aspect-[1/1.414] bg-white relative overflow-hidden flex flex-col ${isThumbnail ? 'scale-[0.2] origin-top-left shadow-md' : 'shadow-2xl'}`}
          style={{ width: '210mm', height: '297mm', fontFamily: customFont, marginBottom: isThumbnail ? '-230mm' : '0' }}
        >
          <img src={page.imageUrl} className="absolute inset-0 w-full h-full object-cover brightness-75" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 z-[1]" />
          <div className="relative z-[2] flex flex-col items-center justify-between h-full py-32 text-white text-center px-16">
            <h3 className="text-2xl font-black uppercase tracking-[0.5em] opacity-80">{theme} Quest</h3>
            <div className="space-y-6">
              <h1 className="text-8xl font-black uppercase tracking-tighter leading-none drop-shadow-2xl">{page.title}</h1>
              <p className="text-2xl font-bold italic opacity-90">Created for {displayName}</p>
            </div>
            <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/30">
               <Palette size={48} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group/page flex flex-col items-center">
      {!isThumbnail && (
        <div className="mb-4 no-print flex gap-2 w-full max-w-[210mm] px-4">
          <input 
            type="text" 
            placeholder="Edit title..."
            className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold shadow-sm focus:border-indigo-500 outline-none"
            value={regenInput}
            onChange={(e) => setRegenInput(e.target.value)}
          />
          <button onClick={() => onRegenerate(page.id, regenInput)} className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center gap-2">
            <RefreshCw size={14} className={page.isGenerating ? 'animate-spin' : ''} />
            Regen
          </button>
        </div>
      )}

      <div 
        className={`print-page aspect-[1/1.414] bg-white relative overflow-hidden flex flex-col ${isThumbnail ? 'scale-[0.2] origin-top-left shadow-md' : 'shadow-2xl'}`}
        style={{ width: '210mm', height: '297mm', fontFamily: customFont, marginBottom: isThumbnail ? '-230mm' : '0' }}
        onClick={() => setActiveElement(null)}
      >
        {renderThinAdvancedBorder()}

        {/* 1. TOP SECTION: Topic & Title */}
        <div 
          className={`absolute top-16 left-0 w-full px-24 text-center transition-all ${activeElement === 'title' ? 'ring-2 ring-indigo-400 p-2 rounded' : ''}`}
          style={getElementStyle('title')}
          onMouseDown={(e) => handleDrag(e, 'title')}
        >
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">
            {displayName}'s {theme} Adventure
          </div>
          <h2 className="colorable-text text-6xl m-0 uppercase" style={{fontFamily: 'Fredoka'}}>
            {page.title}
          </h2>
          <ResizeHandle elementKey="title" />
        </div>

        {/* 2. UPPER MIDDLE: Reference (Left) & Suggestions (Right) */}
        <div className="absolute top-56 left-24 right-24 h-32">
          {/* Reference Image at Left */}
          <div 
            className={`absolute top-0 left-0 border-2 border-slate-100 shadow-md rotate-1 overflow-hidden transition-all ${activeElement === 'reference' ? 'ring-2 ring-indigo-400' : ''}`}
            style={getElementStyle('reference')}
            onMouseDown={(e) => handleDrag(e, 'reference')}
          >
            <div className="bg-slate-900 text-white text-[7px] font-black px-2 py-1 uppercase text-center">Reference</div>
            <div className="w-[105px] h-[105px]">
              <img src={page.referenceImageUrl} className="w-full h-full object-cover" />
            </div>
            <ResizeHandle elementKey="reference" />
          </div>

          {/* Color Suggestions at Right */}
          <div 
            className={`absolute top-0 right-0 transition-all p-3 rounded-xl bg-slate-50/50 ${activeElement === 'hints' ? 'ring-2 ring-indigo-400' : ''}`}
            style={getElementStyle('hints')}
            onMouseDown={(e) => handleDrag(e, 'hints')}
          >
            <p className="text-[7px] font-black uppercase text-slate-400 mb-2 text-right">Color Palette</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {page.palette?.map((c, i) => (
                <div key={i} className="flex items-center gap-2 justify-end">
                  <span className="text-[8px] font-bold text-slate-700">{c.name}</span>
                  <div className="w-3.5 h-3.5 rounded-sm border border-slate-200" style={{ backgroundColor: c.hex }}></div>
                  <div className="w-3 h-3 border border-slate-300 rounded flex items-center justify-center"><CheckSquare size={7} className="text-slate-100" /></div>
                </div>
              ))}
            </div>
            <ResizeHandle elementKey="hints" />
          </div>
        </div>

        {/* 3. MAIN CENTER: Drawing - Centered & Maximized (Fixed) */}
        <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all flex items-center justify-center overflow-hidden ${activeElement === 'image' ? 'ring-2 ring-indigo-400' : ''}`}
          style={getElementStyle('image')}
        >
          {page.isGenerating ? (
            <div className="flex flex-col items-center gap-4 text-slate-200">
              <RefreshCw size={100} className="animate-spin" />
              <p className="text-[12px] font-black uppercase tracking-widest">Generating Art...</p>
            </div>
          ) : (
            <img 
              src={page.imageUrl} 
              className="w-full h-full object-contain filter grayscale contrast-125" 
              style={{ width: '100%', height: '100%', mixBlendMode: 'multiply' }} 
            />
          )}
        </div>

        {/* 4. BOTTOM SECTION: Story & Small Instructions */}
        <div 
          className={`absolute bottom-20 left-28 right-28 text-center transition-all ${activeElement === 'story' ? 'ring-2 ring-indigo-400 p-2 rounded' : ''}`}
          style={getElementStyle('story')}
          onMouseDown={(e) => handleDrag(e, 'story')}
        >
          <p className="italic font-bold text-xl text-slate-800 leading-relaxed mb-4 px-10">"{page.story}"</p>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 px-6">
            {page.instruction || "Color this magical world with your brightest crayons!"}
          </p>
          <ResizeHandle elementKey="story" />
        </div>

        <div className="absolute bottom-10 right-28 text-[11px] font-bold text-slate-200 italic tracking-widest">SHEET #{pageNumber + 1}</div>
      </div>
    </div>
  );
};

export default PagePreview;
