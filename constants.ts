import { ChartBar, Swords, Heart, Zap, Ghost, Monitor, Shield, Sparkles } from 'lucide-react';

export const GENRES = [
  { id: 'shonen', label: 'Shonen (Action)', icon: Swords },
  { id: 'shojo', label: 'Shojo (Romance)', icon: Heart },
  { id: 'seinen', label: 'Seinen (Gritty)', icon: Ghost },
  { id: 'mecha', label: 'Mecha (Sci-Fi)', icon: Monitor },
  { id: 'fantasy', label: 'Isekai (Fantasy)', icon: Sparkles },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: Zap },
];

export const ROLES = [
  { id: 'protagonist', label: 'Protagonist' },
  { id: 'antagonist', label: 'Antagonist' },
  { id: 'sidekick', label: 'Best Friend' },
  { id: 'mentor', label: 'Mentor' },
  { id: 'rival', label: 'Rival' },
];

export const GENDERS = [
  'Male', 'Female', 'Androgynous', 'Non-binary', 'Robot/Mecha', 'Monster'
];

export const INITIAL_INPUTS = {
  genre: 'shonen',
  role: 'protagonist',
  gender: 'Female',
  personality: 'Determined, hot-headed, fiercely loyal',
  appearance: 'Spiky red hair, scar on left cheek, wears traditional samurai armor with neon accents',
  specialAbility: 'Control over blue flames',
};

// Content for Randomizer
export const RANDOM_PERSONALITIES = [
  "Cold and calculating but loves cats",
  "Loud, obnoxious, but secretly genius",
  "Amnesiac with a dark past",
  "Overly optimistic ray of sunshine",
  "Tired veteran who just wants coffee",
  "Chaotic prankster with god-like powers"
];

export const RANDOM_APPEARANCES = [
  "Glowing tattoos, cyberpunk visor, oversized jacket",
  "Traditional kimono with tactical gear",
  "Made entirely of crystal",
  "School uniform but torn from battle, bandages",
  "Floating cape, multiple eyes, holy aura",
  "Steampunk mechanical limbs, goggles"
];

export const RANDOM_ABILITIES = [
  "Can turn anything into origami",
  "Time manipulation but only for 5 seconds",
  "Summons demon weapons from shadows",
  "Voice that controls gravity",
  "Shoots lasers from fingers",
  "Necromancy but only for bugs"
];