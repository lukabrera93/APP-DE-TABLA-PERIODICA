export type Language = 'es' | 'en' | 'fr' | 'pt';

export type ThemeMode = 'light' | 'dark';

export type AppTab = 'table' | 'molecules' | 'charts' | 'study' | 'progress';

export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

export type ElementBlock = 's' | 'p' | 'd' | 'f';

export type MatterState = 'solid' | 'liquid' | 'gas';

export type ColorOverlayMode =
  | 'category'
  | 'block'
  | 'electronegativity'
  | 'atomic-radius'
  | 'ionization';

export interface LocalizedText {
  es: string;
  en: string;
  fr: string;
  pt: string;
}

export interface ChemicalElement {
  number: number;
  symbol: string;
  names: LocalizedText;
  atomicMass: number;
  category: ElementCategory;
  block: ElementBlock;
  group: number; // 1..18 (3 for lanthanides/actinides)
  period: number; // 1..7
  gridRow: number; // 1..10
  gridCol: number; // 1..18
  stateAtSTP: MatterState;
  electronegativity: number | null; // Pauling scale
  electronConfiguration: string;
  shells: number[];
  meltingPointK: number | null;
  boilingPointK: number | null;
  density: number | null; // g/cm3 at STP
  ionizationEnergyEV: number | null; // 1st ionization energy in eV
  atomicRadiusPm: number | null; // empirical/calculated covalent or van der Waals pm
  oxidationStates: string;
  discoveredBy: string;
  yearDiscovered: string;
  cpkHex: string;
}

export interface MoleculeAtom {
  id: string;
  element: string; // symbol e.g. 'C', 'H', 'O'
  position: [number, number, number]; // Angstroms
}

export interface MoleculeBond {
  from: number; // atom index
  to: number; // atom index
  order: 1 | 2 | 3;
}

export interface Molecule3D {
  id: string;
  formula: string;
  names: LocalizedText;
  geometry: LocalizedText;
  descriptions: LocalizedText;
  molarMass: number;
  bondAngle: string;
  polar: boolean;
  category: 'inorganic' | 'organic' | 'biomolecule' | 'crystal';
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
}

export type QuizTopic =
  | 'mixed'
  | 'symbols'
  | 'numbers'
  | 'categories'
  | 'electronegativity'
  | 'states';

export type QuizScope =
  | 'all'
  | 'first-36'
  | 'metals'
  | 'nonmetals';

export interface QuizQuestion {
  id: string;
  element: ChemicalElement;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizSessionRecord {
  id: string;
  timestamp: number;
  mode: 'quiz' | 'flashcards';
  topic: QuizTopic;
  scope: QuizScope;
  totalQuestions: number;
  correctCount: number;
  bestStreak: number;
  durationSeconds: number;
}

export interface StudyReminderConfig {
  enabled: boolean;
  timeHHMM: string;
  intervalMinutes: number; // 0 = daily at timeHHMM, >0 = repeating interval
  customMessage: string;
  lastTriggeredAt: number | null;
}

export interface ProgressState {
  masteredElements: number[];
  exploredElements: number[];
  quizHistory: QuizSessionRecord[];
  studyDates: string[]; // YYYY-MM-DD local dates
}
