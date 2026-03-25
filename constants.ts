
import { AgeTier, DesignRules } from './types';

export const AGE_RULES: Record<AgeTier, DesignRules> = {
  [AgeTier.TIER_1]: {
    lineThickness: '8pt', fontSize: '32pt', complexity: 'Massive single object', fontFamily: 'Fredoka', whiteSpace: '80%', instructionLength: '1-2 words'
  },
  [AgeTier.TIER_2]: {
    lineThickness: '6pt', fontSize: '24pt', complexity: 'Simple object', fontFamily: 'Fredoka', whiteSpace: '70%', instructionLength: '3-5 words'
  },
  [AgeTier.TIER_3]: {
    lineThickness: '4pt', fontSize: '22pt', complexity: 'Simple scene', fontFamily: 'Fredoka', whiteSpace: '60%', instructionLength: '1 sentence'
  },
  [AgeTier.TIER_4]: {
    lineThickness: '3pt', fontSize: '20pt', complexity: 'Detailed character', fontFamily: 'Inter', whiteSpace: '50%', instructionLength: '2 sentences'
  },
  [AgeTier.TIER_5]: {
    lineThickness: '2pt', fontSize: '16pt', complexity: 'Full scene', fontFamily: 'Inter', whiteSpace: '40%', instructionLength: 'Short paragraph'
  },
  [AgeTier.TIER_6]: {
    lineThickness: '1.5pt', fontSize: '14pt', complexity: 'Advanced sketch', fontFamily: 'Inter', whiteSpace: '30%', instructionLength: 'Detailed'
  }
};

export const THEMES = [
  'Animals', 'Space', 'Vehicles', 'Princess', 'Dinosaurs', 'Nature', 'Fantasy', 'School', 'Ocean', 
  'Robots', 'Monsters', 'Sports', 'Fruit', 'Fairy Tales', 'Music'
];

export const BORDER_STYLES = [
  { id: 'flower_interactive', name: 'Colorable Garden', icon: '🌸' },
  { id: 'geometric_interactive', name: 'Art Deco Frame', icon: '📐' },
  { id: 'star_interactive', name: 'Cosmic Edge', icon: '⭐' },
  { id: 'leaf_interactive', name: 'Organic Vines', icon: '🌿' },
  { id: 'classic_interactive', name: 'Classic Inset', icon: '🖼️' },
  { id: 'bubbles', name: 'Soap Bubbles', icon: '🫧' },
  { id: 'hearts', name: 'Love Hearts', icon: '❤️' },
  { id: 'diamonds', name: 'Diamond Border', icon: '💎' },
  { id: 'zigzag', name: 'Zig Zag Path', icon: '〽️' },
  { id: 'bricks', name: 'Lego Bricks', icon: '🧱' },
  { id: 'clouds', name: 'Fluffy Clouds', icon: '☁️' },
  { id: 'waves', name: 'Ocean Waves', icon: '🌊' },
  { id: 'sun', name: 'Sunny Rays', icon: '☀️' },
  { id: 'lightning', name: 'Bolt Border', icon: '⚡' },
  { id: 'puzzle', name: 'Jigsaw Pieces', icon: '🧩' },
  { id: 'circles', name: 'Magic Orbs', icon: '🔘' },
  { id: 'triangles', name: 'Pyramid Edge', icon: '🔼' },
  { id: 'swirls', name: 'Spiral Galaxy', icon: '🌀' },
  { id: 'checkered', name: 'Racing Flag', icon: '🏁' },
  { id: 'bamboo', name: 'Zen Bamboo', icon: '🎋' },
  { id: 'none', name: 'No Border', icon: '➖' }
];

export const EDGE_STYLES = [
  { id: 'sharp', name: 'Sharp Corners', icon: '📐' },
  { id: 'rounded', name: 'Rounded Smooth', icon: '⚪' },
  { id: 'beveled', name: 'Beveled Edge', icon: '💎' },
  { id: 'scalloped', name: 'Scalloped Edge', icon: '🐚' },
  { id: 'rough', name: 'Hand Drawn', icon: '✏️' },
  { id: 'double', name: 'Double Edge', icon: '⫘' },
  { id: 'dashed', name: 'Dashed Guide', icon: '---' },
  { id: 'dotted', name: 'Dotted Line', icon: '...' },
  { id: 'glow', name: 'Inner Glow', icon: '✨' },
  { id: 'shadow', name: 'Soft Drop', icon: '👤' },
  { id: 'neon', name: 'Neon Line', icon: '💡' },
  { id: 'sketchy', name: 'Rough Sketch', icon: '🖋️' },
  { id: 'antique', name: 'Antique Frame', icon: '🏛️' },
  { id: 'modern', name: 'Modern Trim', icon: '🟦' },
  { id: 'wave_edge', name: 'Wave Trim', icon: '🌊' },
  { id: 'jagged', name: 'Jagged Cliff', icon: '🏔️' },
  { id: 'dot_dash', name: 'Morse Pattern', icon: '.-.' },
  { id: 'thick_thin', name: 'Calligraphy', icon: '🖌️' },
  { id: 'inner_border', name: 'Inset Mirror', icon: '🪞' },
  { id: 'torn', name: 'Torn Paper', icon: '📜' }
];

export const FONT_STYLES = [
  { id: 'Fredoka', name: 'Fredoka (Default)' },
  { id: 'Inter', name: 'Inter Sans' },
  { id: 'Comic Sans MS', name: 'Playful Script' },
  { id: 'Georgia', name: 'Serif Pro' },
  { id: 'Montserrat', name: 'Montserrat' },
  { id: 'Poppins', name: 'Poppins' },
  { id: 'Quicksand', name: 'Quicksand' },
  { id: 'Open Sans', name: 'Open Sans' },
  { id: 'Lato', name: 'Lato' },
  { id: 'Roboto', name: 'Roboto' },
  { id: 'Ubuntu', name: 'Ubuntu' },
  { id: 'Caveat', name: 'Caveat' },
  { id: 'Pacifico', name: 'Pacifico' },
  { id: 'Dancing Script', name: 'Dancing Script' },
  { id: 'Gloria Hallelujah', name: 'Gloria Hallelujah' },
  { id: 'Patrick Hand', name: 'Patrick Hand' },
  { id: 'Amatic SC', name: 'Amatic SC' },
  { id: 'Special Elite', name: 'Special Elite' },
  { id: 'Comfortaa', name: 'Comfortaa' },
  { id: 'Bangers', name: 'Bangers' }
];
