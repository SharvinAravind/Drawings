
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import PagePreview from './components/PagePreview';
import { AgeTier, Theme, BookConfig, PageType, ColoringPage, ElementLayout, BookHistory, UIThemeStyle, Notification } from './types';
import { generateLineArt, generatePageMetadata, generateColoredReference } from './services/gemini';
import { LayoutGrid, BookOpen, Printer, Download, Sparkles, Undo, Redo } from 'lucide-react';

const SUBJECT_POOL: Record<Theme, string[]> = {
  [Theme.ANIMALS]: ['Lion', 'Giraffe', 'Puppy', 'Cat', 'Owl', 'Elephant', 'Monkey', 'Horse', 'Rabbit', 'Penguin', 'Zebra', 'Turtle'],
  [Theme.SPACE]: ['Rocket', 'Alien', 'Star', 'Planet', 'Astronaut', 'Galaxy', 'Moon', 'Satellite', 'Rover', 'Comet', 'Cockpit', 'Saturn'],
  [Theme.VEHICLES]: ['Racecar', 'Firetruck', 'Police Car', 'Tractor', 'Sailboat', 'Airplane', 'Helicopter', 'Train', 'Scooter', 'Bulldozer', 'Submarine', 'Monster Truck'],
  [Theme.PRINCESS]: ['Castle', 'Crown', 'Gown', 'Carriage', 'Slipper', 'Mirror', 'Garden', 'Tiara', 'Godmother', 'Bird', 'Rose', 'Ballroom'],
  [Theme.DINOSAURS]: ['T-Rex', 'Triceratops', 'Pterodactyl', 'Stegosaurus', 'Brachiosaurus', 'Egg', 'Volcano', 'Ankylosaurus', 'Velociraptor', 'Spinosaurus', 'Diplodocus'],
  [Theme.NATURE]: ['Tree', 'Rose', 'Mountain', 'River', 'Garden', 'Butterfly', 'Mushroom', 'Rain', 'Rainbow', 'Squirrel', 'Forest', 'Sunflower'],
  [Theme.FANTASY]: ['Dragon', 'Wand', 'Wizard', 'Crystal', 'Unicorn', 'Island', 'Chest', 'Fairy', 'Phoenix', 'Griffin', 'Potion', 'Cave'],
  [Theme.SCHOOL]: ['Bus', 'Backpack', 'Teacher', 'Books', 'Easel', 'Globe', 'Pencil', 'Building', 'Slide', 'Lunchbox', 'Chalkboard', 'Computer'],
  [Theme.OCEAN]: ['Whale', 'Coral', 'Shark', 'Dolphin', 'Octopus', 'Submarine', 'Turtle', 'Starfish', 'Seahorse', 'Jellyfish', 'Clownfish', 'Ship'],
  [Theme.ROBOTS]: ['Cyborg', 'DandBot', 'Mech', 'Drone', 'Battery Bot', 'Hover Robot', 'Computer Head', 'Solar Bot', 'Small Gear', 'Large Robot Arm'],
  [Theme.MONSTERS]: ['Happy Ghost', 'Fuzzy Monster', 'Giant Eye', 'Octo-Monster', 'Swamp Creature', 'Mini Imp', 'Blob Monster', 'Forest Spirit'],
  [Theme.SPORTS]: ['Soccer Ball', 'Basket Hoop', 'Tennis Racket', 'Bat', 'Runner', 'Helmet', 'Bicycle', 'Surfboard', 'Skateboard', 'Goal'],
  [Theme.FRUIT]: ['Apple', 'Banana', 'Orange', 'Strawberry', 'Pineapple', 'Watermelon', 'Grape', 'Cherry', 'Mango', 'Pear'],
  [Theme.FAIRYTALES]: ['Mirror', 'Gingerbread House', 'Magic Lamp', 'Beanstalk', 'Spinning Wheel', 'Glass Slipper', 'Tower', 'Golden Goose'],
  [Theme.MUSIC]: ['Guitar', 'Piano', 'Drum Set', 'Trumpet', 'Violin', 'Harp', 'Microphone', 'Note', 'Headphones', 'Speaker']
};

const App: React.FC = () => {
  const [config, setConfig] = useState<BookConfig>({
    childName: '', ageTier: AgeTier.TIER_3, theme: Theme.ANIMALS, uiTheme: UIThemeStyle.CLAYMORPHISM, length: 12,
    includePuzzles: false, includeTracing: true, includeCertificate: true,
    format: '8.5x11', useBleed: true, pages: [], customFont: 'Fredoka', customBorder: 'flower_interactive', edgeStyle: 'rounded'
  });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentView, setCurrentView] = useState<'preview' | 'grid'>('preview');
  const [history, setHistory] = useState<BookHistory[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHighSpeed, setIsHighSpeed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('smartcolor_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const addNotification = (msg: string, status: Notification['status']) => {
    const id = Date.now().toString();
    setNotifications(prev => [{ id, message: msg, status, timestamp: Date.now() }, ...prev].slice(0, 30));
  };

  const updateConfig = (updates: Partial<BookConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleBuildBook = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    
    const themeSubjects = SUBJECT_POOL[config.theme];
    const targetLength = Math.max(1, Math.min(20, config.length));
    const newPages: ColoringPage[] = [];
    
    addNotification(`Initiating ${isHighSpeed ? '10x Ultra-Parallel' : '3x Parallel'} Synthesis Engine...`, 'running');

    // 1. Setup Collection Structure
    newPages.push({ 
      id: 'cover', type: PageType.COVER, title: `${config.theme} Adventure`, isGenerating: true,
      layout: { title: { x: 0, y: 0, fontSize: 80 } }
    });

    for (let i = 0; i < targetLength; i++) {
       const subject = themeSubjects[i % themeSubjects.length];
       newPages.push({ 
         id: `page-${i}`, type: PageType.COLORING, title: subject, isGenerating: true,
         layout: { 
           image: { x: 0, y: 0, width: 720, height: 720 },
           title: { x: 0, y: 0, fontSize: 48 },
           reference: { x: 0, y: 0, width: 140, height: 140 },
           hints: { x: 0, y: 0, width: 320 },
           story: { x: 0, y: 0, fontSize: 18 }
         }
       });
    }
    setConfig(prev => ({ ...prev, pages: newPages }));

    // 2. Generation Engine
    const concurrencyBatch = isHighSpeed ? newPages.length : 4;
    for (let i = 0; i < newPages.length; i += concurrencyBatch) {
      const currentBatch = newPages.slice(i, i + concurrencyBatch);
      await Promise.all(currentBatch.map(async (page) => {
        try {
          const isCover = page.type === PageType.COVER;
          const [meta, coloredRef] = await Promise.all([
            generatePageMetadata(config.theme, config.ageTier, page.title),
            generateColoredReference(config.theme, config.ageTier, page.title, isCover)
          ]);
          const art = isCover ? coloredRef : await generateLineArt(config.theme, config.ageTier, page.type, page.title);
          
          setConfig(prev => ({
            ...prev,
            pages: prev.pages.map(p => p.id === page.id ? {
              ...p,
              imageUrl: art || undefined,
              referenceImageUrl: !isCover ? coloredRef || undefined : undefined,
              title: meta.title || p.title,
              story: meta.story,
              instruction: meta.instruction,
              palette: meta.palette,
              isGenerating: false
            } : p)
          }));
        } catch (err) {
          setConfig(prev => ({ ...prev, pages: prev.pages.map(p => p.id === page.id ? { ...p, isGenerating: false } : p) }));
        }
      }));
    }

    addNotification('Collection Synthesized Successfully!', 'success');
    setIsGenerating(false);
  };

  const handlePrint = () => {
    addNotification("Finalizing High-Resolution Export...", "progress");
    setTimeout(() => window.print(), 500);
  };

  return (
    <div className={`flex h-screen overflow-hidden ${config.uiTheme === UIThemeStyle.FUTURISTIC ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <Sidebar 
        config={config} updateConfig={updateConfig} onGenerate={handleBuildBook} isGenerating={isGenerating} 
        history={history} onLoadHistory={(h) => setConfig(h.config)} onClearHistory={() => setHistory([])}
        notifications={notifications} clearNotifications={() => setNotifications([])}
        isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed}
        isHighSpeed={isHighSpeed} setIsHighSpeed={setIsHighSpeed}
      />

      <main className={`sidebar-transition flex-1 flex flex-col relative overflow-hidden h-full ${isCollapsed ? 'ml-0' : 'ml-96'}`}>
        <header className="no-print h-20 flex items-center justify-between px-10 z-[80] bg-white border-b border-slate-100 shadow-sm">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setCurrentView('preview')} className={`px-5 py-2 rounded-lg text-[11px] font-black uppercase transition-all ${currentView === 'preview' ? 'bg-white shadow-lg text-indigo-600' : 'opacity-60'}`}>Live Editor</button>
            <button onClick={() => setCurrentView('grid')} className={`px-5 py-2 rounded-lg text-[11px] font-black uppercase transition-all ${currentView === 'grid' ? 'bg-white shadow-lg text-indigo-600' : 'opacity-60'}`}>Page Matrix</button>
          </div>

          <div className="flex gap-3">
            <button onClick={handlePrint} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[11px] font-black uppercase flex items-center gap-2 hover:bg-slate-800 transition-all"><Printer size={16} /> Print PDF</button>
            <button onClick={handlePrint} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[11px] font-black uppercase flex items-center gap-2 hover:bg-indigo-700 transition-all"><Download size={16} /> Export KDP</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-12 scroll-smooth bg-slate-50/30">
          {config.pages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-20">
              <Sparkles size={110} className="text-indigo-600 mb-10 animate-pulse" />
              <h2 className="text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight">Pro Coloring Studio</h2>
              <p className="text-slate-500 text-xl mb-12 leading-relaxed">Synthesize high-fidelity coloring collections with uncolored geometric borders and ultra-parallel generation technology.</p>
              <button onClick={handleBuildBook} className="px-12 py-6 bg-indigo-600 text-white rounded-3xl font-black text-xl uppercase shadow-2xl hover:scale-105 active:scale-95 transition-all">Launch Synthesis</button>
            </div>
          ) : (
            <div className={currentView === 'preview' ? 'space-y-64 flex flex-col items-center pb-[600px]' : 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 pb-48'}>
              {config.pages.map((page, index) => (
                <div key={page.id} className={currentView === 'preview' ? 'w-full max-w-5xl' : 'aspect-[1/1.414] overflow-hidden rounded-3xl border border-slate-200 cursor-pointer shadow-md hover:shadow-xl transition-all'}>
                   <PagePreview 
                    page={page} pageNumber={index} theme={config.theme} ageTier={config.ageTier}
                    childName={config.childName} customFont={config.customFont} customBorder={config.customBorder}
                    useBleed={config.useBleed} onUpdateLayout={() => {}} onRegenerate={() => {}}
                    isThumbnail={currentView === 'grid'}
                   />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
