
export enum AgeTier {
  TIER_1 = '1-2',
  TIER_2 = '3-4',
  TIER_3 = '5-6',
  TIER_4 = '7-9',
  TIER_5 = '10-12',
  TIER_6 = '13-15'
}

export enum PageType {
  COVER = 'Cover',
  COLORING = 'Coloring',
  TRACING = 'Tracing',
  PUZZLE = 'Puzzle',
  CERTIFICATE = 'Certificate'
}

export enum Theme {
  ANIMALS = 'Animals',
  SPACE = 'Space',
  VEHICLES = 'Vehicles',
  PRINCESS = 'Princess',
  DINOSAURS = 'Dinosaurs',
  NATURE = 'Nature',
  FANTASY = 'Fantasy',
  SCHOOL = 'School',
  OCEAN = 'Ocean',
  ROBOTS = 'Robots',
  MONSTERS = 'Monsters',
  SPORTS = 'Sports',
  FRUIT = 'Fruit',
  FAIRYTALES = 'Fairy Tales',
  MUSIC = 'Music'
}

export enum UIThemeStyle {
  MINIMALISM = 'Minimalism',
  NEUMORPHISM = 'Neumorphism',
  GLASSMORPHISM = 'Glassmorphism',
  SKEUOMORPHISM = 'Skeuomorphism',
  NEO_BRUTALISM = 'Neo-Brutalism',
  CLAYMORPHISM = 'Claymorphism',
  LIQUID_GLASS = 'Liquid Glass',
  RETRO = 'Retro',
  FUTURISTIC = 'Futuristic',
  ORGANIC = 'Organic'
}

export interface DesignRules {
  lineThickness: string;
  fontSize: string;
  complexity: string;
  fontFamily: string;
  whiteSpace: string;
  instructionLength: string;
}

export interface ElementLayout {
  x: number;
  y: number;
  width?: number;
  height?: number;
  fontSize?: number;
  content?: string;
}

export interface ColoringPage {
  id: string;
  type: PageType;
  title: string;
  imageUrl?: string;
  referenceImageUrl?: string;
  instruction?: string;
  story?: string;
  lesson?: string;
  isGenerating: boolean;
  regenerationPrompt?: string;
  palette?: { name: string, hex: string }[];
  layout?: {
    topic?: ElementLayout;
    title?: ElementLayout;
    image?: ElementLayout;
    reference?: ElementLayout;
    story?: ElementLayout;
    instruction?: ElementLayout;
    pageNumber?: ElementLayout;
    hints?: ElementLayout;
  };
}

export interface BookHistory {
  id: string;
  timestamp: number;
  config: BookConfig;
}

export interface BookConfig {
  childName: string;
  ageTier: AgeTier;
  theme: Theme;
  uiTheme: UIThemeStyle;
  length: number;
  includePuzzles: boolean;
  includeTracing: boolean;
  includeCertificate: boolean;
  format: 'A4' | '8.5x11';
  useBleed: boolean;
  pages: ColoringPage[];
  customFont: string;
  customBorder: string;
  edgeStyle: string;
}

export interface Notification {
  id: string;
  message: string;
  status: 'running' | 'progress' | 'success' | 'failure';
  progress?: number;
  estTime?: number;
  timestamp: number;
}
