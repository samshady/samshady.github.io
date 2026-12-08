export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'tools' | 'radars' | 'local';
  url: string;
  localUrl?: string;
  github?: string;
  accentColor: string;
  badges: string[];
  icon: string;
  previewImage?: string;
  isLocalOnly?: boolean;
}

export const CATEGORIES = [
  { id: 'all', label: 'All Toys & Apps' },
  { id: 'tools', label: 'Interactive Tools' },
  { id: 'radars', label: 'Hardware Radars' },
  { id: 'local', label: 'Local Guides' },
] as const;

export const PROJECTS: Project[] = [
  {
    id: 'voice-flow',
    title: 'VoiceFlow',
    tagline: 'Real-time streaming speech dictation',
    description: 'Zero-latency streaming dictation powered by Moonshine v2 and Faster-Whisper GPU polish with instant note capture.',
    category: 'tools',
    url: '',
    isLocalOnly: true,
    accentColor: '#89b4fa', // Blue
    badges: ['Moonshine v2', 'Faster-Whisper', 'Web Audio', 'Private Tailnet'],
    icon: 'mic',
    previewImage: './previews/voice-flow.svg',
  },
  {
    id: 'tier-builder',
    title: 'TierCraft',
    tagline: 'Modern local-first tier list maker',
    description: 'Fast, private tier list maker with animated GIFs, text cards, 1v1 gauntlet ranking, zero-knowledge encrypted short links, and crisp high-resolution image exports.',
    category: 'tools',
    url: 'https://tier.samshady.dev/',
    accentColor: '#fab387', // Peach
    badges: ['React 19', '@dnd-kit', 'IndexedDB', 'E2E Share'],
    icon: 'layers',
    previewImage: './previews/tier-builder.svg',
  },
  {
    id: 'watch-radar',
    title: 'Watch Radar',
    tagline: 'Budget & AliExpress horology guide',
    description: 'Curated sub-€80 watches tailored for 15 to 17 cm wrists with true lug-to-lug dimensions and movement benchmarks.',
    category: 'radars',
    url: 'https://watches.samshady.dev/',
    accentColor: '#f9e2af', // Amber
    badges: ['Horology', 'Seiko NH35/VH31', 'Sapphire', 'Alloy Bench'],
    icon: 'watch',
    previewImage: './previews/watch-radar.svg',
  },
  {
    id: 'retro-handhelds-radar',
    title: 'Retro Handhelds Radar',
    tagline: 'European buyer guide & spec matrix',
    description: 'Interactive European price tracker, PortMaster readiness matrix, and custom firmware guide for handheld gaming.',
    category: 'radars',
    url: 'https://handhelds.samshady.dev/',
    accentColor: '#a6e3a1', // Emerald
    badges: ['muOS/OnionOS', 'PortMaster', 'Anbernic/Miyoo', 'EU Pricing'],
    icon: 'gamepad-2',
    previewImage: './previews/retro-handhelds-radar.svg',
  },
  {
    id: 'iem-radar',
    title: 'IEM Radar & Chi-Fi Notes',
    tagline: 'Acoustic database & ear-canal guide',
    description: 'Acoustic consensus database evaluating 35 budget in-ear monitors with nozzle dimensions, sound curves, and on-demand YouTube demos.',
    category: 'radars',
    url: 'https://iems.samshady.dev/',
    accentColor: '#cba6f7', // Mauve
    badges: ['Audiophile', 'Harman Target', 'Nozzle Specs', 'Sound Demos'],
    icon: 'headphones',
    previewImage: './previews/iem-radar.svg',
  },
  {
    id: 'halle-cafes',
    title: 'Halle Cafés',
    tagline: 'Offline specialty coffee guide & map',
    description: 'Specialty coffee discovery PWA with live opening hours, MapLibre GL vector tiles, and personal visit logger.',
    category: 'local',
    url: 'https://cafes.samshady.dev/',
    accentColor: '#f5e0dc', // Rosewater
    badges: ['PWA', 'MapLibre GL', 'Vector Tiles', 'Offline-First'],
    icon: 'coffee',
    previewImage: './previews/halle-cafes.svg',
  },
  {
    id: 'safestep',
    title: 'SafeStep',
    tagline: 'Evidence-based personal safety guide (DE)',
    description: 'Situational personal safety playbooks, free German SOS setup checklist, vetted tools, and WaffG legal fact-checks with zero tracking.',
    category: 'local',
    url: 'https://safety.samshady.dev/',
    accentColor: '#94e2d5', // Teal
    badges: ['Germany Law', 'Playbooks', 'Offline Print', 'Zero Tracking'],
    icon: 'shield-check',
    previewImage: './previews/safestep.svg',
  },
];
