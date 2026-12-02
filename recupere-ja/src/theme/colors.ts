/**
 * Paleta institucional: azul-escuro (autoridade), verde-segurança (ação/sucesso)
 * e branco. Variações de alto contraste para acessibilidade.
 */

export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  /** Azul institucional (cabeçalhos, faixa superior). */
  brand: string;
  onBrand: string;
  /** Verde-segurança (botões principais, checks, progresso). */
  accent: string;
  onAccent: string;
  accentSoft: string;
  link: string;
  chipBg: string;
  chipText: string;
  info: { bg: string; border: string; title: string; text: string };
  warning: { bg: string; border: string; title: string; text: string };
  danger: { bg: string; border: string; title: string; text: string };
  success: { bg: string; border: string; title: string; text: string };
}

const light: Palette = {
  bg: '#F3F6F9',
  surface: '#FFFFFF',
  surfaceAlt: '#EAF0F5',
  text: '#0B1F33',
  textMuted: '#44566A',
  border: '#D3DDE6',
  brand: '#0B2E4F',
  onBrand: '#FFFFFF',
  accent: '#0B7A50',
  onAccent: '#FFFFFF',
  accentSoft: '#DFF2E9',
  link: '#0A5BA8',
  chipBg: '#E6EDF3',
  chipText: '#0B1F33',
  info: { bg: '#E2F0F9', border: '#9CC6E4', title: '#0B4F82', text: '#16324A' },
  warning: { bg: '#FCEBDD', border: '#F0B88E', title: '#9A3E0C', text: '#3D2210' },
  danger: { bg: '#FDE6E6', border: '#EDA3A3', title: '#9E1B1B', text: '#3F1414' },
  success: { bg: '#DFF2E9', border: '#8FD0B1', title: '#0B6A46', text: '#0F2E22' },
};

const dark: Palette = {
  bg: '#07121D',
  surface: '#0E1F30',
  surfaceAlt: '#14293D',
  text: '#EAF1F7',
  textMuted: '#A7B7C7',
  border: '#24405A',
  brand: '#0B2E4F',
  onBrand: '#FFFFFF',
  accent: '#2BB57D',
  onAccent: '#04150D',
  accentSoft: '#113A2A',
  link: '#7CC1FF',
  chipBg: '#1B3550',
  chipText: '#EAF1F7',
  info: { bg: '#0F2A42', border: '#2C5D86', title: '#8CCBFF', text: '#D9E8F5' },
  warning: { bg: '#3A230F', border: '#7A4A1F', title: '#FFB37A', text: '#F6E3D3' },
  danger: { bg: '#3B1416', border: '#7D2B2F', title: '#FF9C9C', text: '#F6DADA' },
  success: { bg: '#103626', border: '#2A7A55', title: '#6FE0AC', text: '#D7F2E5' },
};

/** Alto contraste: texto puro, bordas fortes, sem tons acinzentados. */
const lightHC: Palette = {
  ...light,
  bg: '#FFFFFF',
  text: '#000000',
  textMuted: '#000000',
  border: '#000000',
  brand: '#001A33',
  accent: '#005C38',
  link: '#00408A',
  chipBg: '#FFFFFF',
  chipText: '#000000',
  info: { ...light.info, border: '#000000', text: '#000000' },
  warning: { ...light.warning, border: '#000000', text: '#000000' },
  danger: { ...light.danger, border: '#000000', text: '#000000' },
  success: { ...light.success, border: '#000000', text: '#000000' },
};

const darkHC: Palette = {
  ...dark,
  bg: '#000000',
  surface: '#000000',
  surfaceAlt: '#0A0A0A',
  text: '#FFFFFF',
  textMuted: '#FFFFFF',
  border: '#FFFFFF',
  accent: '#3DFFA8',
  onAccent: '#000000',
  link: '#9FD4FF',
  chipBg: '#000000',
  chipText: '#FFFFFF',
  info: { ...dark.info, border: '#FFFFFF', text: '#FFFFFF' },
  warning: { ...dark.warning, border: '#FFFFFF', text: '#FFFFFF' },
  danger: { ...dark.danger, border: '#FFFFFF', text: '#FFFFFF' },
  success: { ...dark.success, border: '#FFFFFF', text: '#FFFFFF' },
};

export function getPalette(scheme: 'light' | 'dark', highContrast: boolean): Palette {
  if (scheme === 'dark') return highContrast ? darkHC : dark;
  return highContrast ? lightHC : light;
}

/** Cores de marca das plataformas (usadas no PlatformIcon). */
export const PLATFORM_COLORS = {
  google: '#1A73E8',
  outlook: '#0F6CBD',
  apple: '#333A44',
  facebook: '#1877F2',
  instagram: '#C13584',
  whatsapp: '#128C4A',
} as const;
