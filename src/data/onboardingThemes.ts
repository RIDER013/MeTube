export type InterestId =
  | 'gaming'
  | 'technology'
  | 'music'
  | 'entertainment'
  | 'sport'
  | 'food'
  | 'travel'
  | 'education'
  | 'business'
  | 'art'
  | 'nature'
  | 'lifestyle'
  | 'other';

export interface InterestCategory {
  id: InterestId;
  label: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
  accentColor: string;
  videoCategories: string[];
  iconImage?: string;
  imageBg?: string;
  imageFit?: 'cover' | 'contain' | 'crop-top';
}

export type DashboardLayoutStyle = 'spotlight' | 'grid' | 'cinema' | 'magazine' | 'compact';

export interface DashboardTheme {
  id: string;
  name: string;
  layoutStyle: DashboardLayoutStyle;
  isLight?: boolean;
  affinity: InterestId[];
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  text: string;
  muted: string;
  heroGlow: string;
}

export const INTEREST_CATEGORIES: InterestCategory[] = [
  {
    id: 'gaming',
    label: 'Gaming',
    gradientFrom: '#7c3aed',
    gradientTo: '#22d3ee',
    glowColor: 'rgba(139, 92, 246, 0.45)',
    accentColor: '#a855f7',
    videoCategories: ['Gaming', 'Automotive'],
    iconImage: '/assets/aistudio/image_73041286.png',
    imageBg: '#ffffff',
    imageFit: 'contain',
  },
  {
    id: 'technology',
    label: 'Technology',
    gradientFrom: '#0284c7',
    gradientTo: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.45)',
    accentColor: '#22d3ee',
    videoCategories: ['Technology', 'Coding'],
    iconImage: '/assets/aistudio/image_f0a6fd8a.png',
    imageBg: '#071320',
    imageFit: 'cover',
  },
  {
    id: 'music',
    label: 'Music',
    gradientFrom: '#e11d48',
    gradientTo: '#8b5cf6',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    accentColor: '#fb7185',
    videoCategories: ['Music'],
    iconImage: '/assets/aistudio/image_d02a6013.png',
    imageBg: '#090915',
    imageFit: 'cover',
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    gradientFrom: '#db2777',
    gradientTo: '#9333ea',
    glowColor: 'rgba(219, 39, 119, 0.40)',
    accentColor: '#f472b6',
    videoCategories: ['Entertainment', 'Live', 'Automotive'],
  },
  {
    id: 'sport',
    label: 'Sport',
    gradientFrom: '#059669',
    gradientTo: '#84cc16',
    glowColor: 'rgba(16, 185, 129, 0.40)',
    accentColor: '#34d399',
    videoCategories: ['Sport', 'Automotive'],
  },
  {
    id: 'food',
    label: 'Food',
    gradientFrom: '#ea580c',
    gradientTo: '#facc15',
    glowColor: 'rgba(249, 115, 22, 0.45)',
    accentColor: '#fb923c',
    videoCategories: ['Cooking', 'Food'],
    iconImage: '/assets/aistudio/image_2c9d8a50.png',
    imageBg: '#ffffff',
    imageFit: 'contain',
  },
  {
    id: 'travel',
    label: 'Travel',
    gradientFrom: '#0d9488',
    gradientTo: '#38bdf8',
    glowColor: 'rgba(20, 184, 166, 0.45)',
    accentColor: '#2dd4bf',
    videoCategories: ['Travel', 'Automotive'],
    iconImage: '/assets/aistudio/image_3c4ee078.png',
    imageBg: '#ffffff',
    imageFit: 'crop-top',
  },
  {
    id: 'education',
    label: 'Education',
    gradientFrom: '#4f46e5',
    gradientTo: '#3b82f6',
    glowColor: 'rgba(99, 102, 241, 0.40)',
    accentColor: '#818cf8',
    videoCategories: ['Coding', 'Technology', 'Education'],
  },
  {
    id: 'business',
    label: 'Business',
    gradientFrom: '#b45309',
    gradientTo: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.38)',
    accentColor: '#fbbf24',
    videoCategories: ['Business', 'Podcasts', 'Technology'],
  },
  {
    id: 'art',
    label: 'Art & Creativity',
    gradientFrom: '#c026d3',
    gradientTo: '#fb7185',
    glowColor: 'rgba(192, 38, 211, 0.40)',
    accentColor: '#e879f9',
    videoCategories: ['Art', 'Technology'],
  },
  {
    id: 'nature',
    label: 'Nature & Animals',
    gradientFrom: '#15803d',
    gradientTo: '#10b981',
    glowColor: 'rgba(34, 197, 94, 0.38)',
    accentColor: '#4ade80',
    videoCategories: ['Nature', 'Travel'],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    gradientFrom: '#f59e0b',
    gradientTo: '#fb7185',
    glowColor: 'rgba(251, 146, 60, 0.42)',
    accentColor: '#fdba74',
    videoCategories: ['Lifestyle', 'Cooking'],
    iconImage: '/assets/aistudio/image_a6c7fe33.png',
    imageBg: '#ffffff',
    imageFit: 'contain',
  },
  {
    id: 'other',
    label: 'Other / Mix',
    gradientFrom: '#475569',
    gradientTo: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.38)',
    accentColor: '#38bdf8',
    videoCategories: ['All'],
  },
];

export const DASHBOARD_THEMES: DashboardTheme[] = [
  // Gaming & Esports
  {
    id: 'cyber-arena',
    name: 'Cyber Arena',
    layoutStyle: 'spotlight',
    affinity: ['gaming', 'technology', 'entertainment'],
    bg: '#090913',
    surface: '#121224',
    surfaceElevated: '#1d1d38',
    border: '#2c2b4f',
    accent: '#a855f7',
    accentSoft: 'rgba(168, 85, 247, 0.18)',
    accentText: '#ffffff',
    text: '#f8fafc',
    muted: '#9ea2c0',
    heroGlow: 'rgba(168, 85, 247, 0.24)',
  },
  {
    id: 'crimson-pro',
    name: 'Crimson Velocity',
    layoutStyle: 'grid',
    affinity: ['gaming', 'sport', 'entertainment', 'other'],
    bg: '#0f0f0f',
    surface: '#171717',
    surfaceElevated: '#252525',
    border: '#2c2c2c',
    accent: '#ef4444',
    accentSoft: 'rgba(239, 68, 68, 0.18)',
    accentText: '#ffffff',
    text: '#ffffff',
    muted: '#a3a3a3',
    heroGlow: 'rgba(239, 68, 68, 0.22)',
  },
  // Technology & Education
  {
    id: 'quantum-cyan',
    name: 'Quantum Circuit',
    layoutStyle: 'compact',
    affinity: ['technology', 'education', 'gaming'],
    bg: '#071018',
    surface: '#0e1b27',
    surfaceElevated: '#16293b',
    border: '#1f3a52',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.18)',
    accentText: '#041219',
    text: '#f0f9ff',
    muted: '#8fb4cc',
    heroGlow: 'rgba(6, 182, 212, 0.22)',
  },
  {
    id: 'cobalt-lab',
    name: 'Cobalt Focus',
    layoutStyle: 'magazine',
    affinity: ['education', 'technology', 'business'],
    bg: '#0b1020',
    surface: '#121a30',
    surfaceElevated: '#1b2645',
    border: '#28365e',
    accent: '#6366f1',
    accentSoft: 'rgba(99, 102, 241, 0.20)',
    accentText: '#ffffff',
    text: '#f1f5f9',
    muted: '#99a8cc',
    heroGlow: 'rgba(99, 102, 241, 0.22)',
  },
  // Music & Entertainment & Art
  {
    id: 'vinyl-pulse',
    name: 'Vinyl Pulse',
    layoutStyle: 'cinema',
    affinity: ['music', 'entertainment', 'art'],
    bg: '#130910',
    surface: '#1f101a',
    surfaceElevated: '#2f1928',
    border: '#44253b',
    accent: '#f43f5e',
    accentSoft: 'rgba(244, 63, 94, 0.20)',
    accentText: '#ffffff',
    text: '#fff1f2',
    muted: '#c79ab0',
    heroGlow: 'rgba(244, 63, 94, 0.24)',
  },
  {
    id: 'prism-studio',
    name: 'Prism Atelier',
    layoutStyle: 'magazine',
    affinity: ['art', 'music', 'lifestyle', 'entertainment'],
    bg: '#120c1a',
    surface: '#1d1429',
    surfaceElevated: '#2c1f3d',
    border: '#3f2d57',
    accent: '#e879f9',
    accentSoft: 'rgba(232, 121, 249, 0.18)',
    accentText: '#1a0921',
    text: '#faf5ff',
    muted: '#bda8d4',
    heroGlow: 'rgba(232, 121, 249, 0.22)',
  },
  // Sport & Nature
  {
    id: 'emerald-turf',
    name: 'Emerald Canopy',
    layoutStyle: 'spotlight',
    affinity: ['nature', 'sport', 'travel'],
    bg: '#08130e',
    surface: '#0f2119',
    surfaceElevated: '#183327',
    border: '#234a39',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.20)',
    accentText: '#041c13',
    text: '#ecfdf5',
    muted: '#8ebaa6',
    heroGlow: 'rgba(16, 185, 129, 0.22)',
  },
  {
    id: 'alpine-horizon',
    name: 'Alpine Horizon',
    layoutStyle: 'cinema',
    affinity: ['travel', 'nature', 'sport'],
    bg: '#081417',
    surface: '#102328',
    surfaceElevated: '#19353c',
    border: '#254c56',
    accent: '#14b8a6',
    accentSoft: 'rgba(20, 184, 166, 0.20)',
    accentText: '#041c1a',
    text: '#f0fdfa',
    muted: '#8eb9be',
    heroGlow: 'rgba(20, 184, 166, 0.22)',
  },
  // Food, Business & Lifestyle
  {
    id: 'saffron-hearth',
    name: 'Saffron Lounge',
    layoutStyle: 'spotlight',
    affinity: ['food', 'lifestyle', 'music'],
    bg: '#150f0a',
    surface: '#211810',
    surfaceElevated: '#302317',
    border: '#453322',
    accent: '#f97316',
    accentSoft: 'rgba(249, 115, 22, 0.20)',
    accentText: '#1c0c02',
    text: '#fff7ed',
    muted: '#c6a991',
    heroGlow: 'rgba(249, 115, 22, 0.22)',
  },
  {
    id: 'obsidian-gold',
    name: 'Executive Gold',
    layoutStyle: 'compact',
    affinity: ['business', 'education', 'food', 'other'],
    bg: '#100f0c',
    surface: '#1a1813',
    surfaceElevated: '#27241c',
    border: '#3a3529',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.20)',
    accentText: '#1a1202',
    text: '#fefce8',
    muted: '#b9b09a',
    heroGlow: 'rgba(245, 158, 11, 0.20)',
  },
  // Light / Editorial Blush & Ivory Options
  {
    id: 'blush-minimal',
    name: 'Blush Studio',
    layoutStyle: 'magazine',
    isLight: true,
    affinity: ['lifestyle', 'art', 'food', 'music', 'other'],
    bg: '#fff7f5',
    surface: '#ffffff',
    surfaceElevated: '#ffeae6',
    border: '#f3d5cf',
    accent: '#e04362',
    accentSoft: 'rgba(224, 67, 98, 0.12)',
    accentText: '#ffffff',
    text: '#2b1818',
    muted: '#755858',
    heroGlow: 'rgba(224, 67, 98, 0.14)',
  },
  {
    id: 'ivory-slate',
    name: 'Ivory Editorial',
    layoutStyle: 'grid',
    isLight: true,
    affinity: ['education', 'business', 'travel', 'nature', 'lifestyle', 'other'],
    bg: '#f6f7f9',
    surface: '#ffffff',
    surfaceElevated: '#eaedf2',
    border: '#dce1ea',
    accent: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    accentText: '#ffffff',
    text: '#0f172a',
    muted: '#526075',
    heroGlow: 'rgba(37, 99, 235, 0.12)',
  },
];

export const DEFAULT_DASHBOARD_THEME_ID = 'crimson-pro';

/**
 * Dynamically curates 5 distinct dashboard themes tailored to the user's selected interests,
 * ensuring visual variety across layouts and color moods.
 */
export function getDashboardThemesForInterests(selectedInterests: string[]): DashboardTheme[] {
  const selectedSet = new Set(selectedInterests);

  const scored = DASHBOARD_THEMES.map((theme, idx) => {
    let score = 0;
    theme.affinity.forEach((interest, pos) => {
      if (selectedSet.has(interest)) {
        // Primary affinity gets higher weight
        score += pos === 0 ? 5 : 3;
      }
    });
    return { theme, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);

  const picked: DashboardTheme[] = [];
  const usedLayouts = new Set<DashboardLayoutStyle>();

  // First pass: pick top matching themes while maximizing layout diversity
  for (const item of scored) {
    if (picked.length >= 5) break;
    if (!usedLayouts.has(item.theme.layoutStyle) || picked.length >= 4) {
      picked.push(item.theme);
      usedLayouts.add(item.theme.layoutStyle);
    }
  }

  // Fill up to 5 if needed
  for (const item of scored) {
    if (picked.length >= 5) break;
    if (!picked.some((t) => t.id === item.theme.id)) {
      picked.push(item.theme);
    }
  }

  return picked;
}

export function getDashboardThemeById(themeId?: string | null): DashboardTheme {
  return DASHBOARD_THEMES.find((t) => t.id === themeId) || DASHBOARD_THEMES.find((t) => t.id === DEFAULT_DASHBOARD_THEME_ID)!;
}

export function getInterestById(id: string): InterestCategory | undefined {
  return INTEREST_CATEGORIES.find((c) => c.id === id);
}
