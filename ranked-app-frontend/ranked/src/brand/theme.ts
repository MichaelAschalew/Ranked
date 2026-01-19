
/**
 * Ranked App Design System
 * 
 * Philosophy: minimalist, high signal-to-noise, status-oriented.
 */

export const COLORS = {
  // Base - Near black for OLED optimization
  background: '#050505',
  surface: '#121212',
  surfaceHighlight: '#1E1E1E',

  // Contrast - Off-white/Neutral Gray
  textPrimary: '#EDEDED',
  textSecondary: '#A0A0A0',
  textTertiary: '#505050',
  
  // Accents - Minimal, tier-based
  accentPrimary: '#D4D4D4', // Silver/Platinum feel
  accentWarning: '#CF6679',
  accentSuccess: '#03DAC6',
  
  // Borders
  border: '#2C2C2C',
  borderHighlight: '#404040',
} as const;

export const TYPOGRAPHY = {
  fonts: {
    // System fonts for now, neutral sans-serif
    display: 'System', 
    body: 'System',
  },
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
    heavy: '800', // For rank importance
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    huge: 48,
  },
  lineHeights: {
    tight: 1.1,
    normal: 1.5,
    relaxed: 1.8,
  }
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const LAYOUT = {
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    round: 9999,
  },
  maxWidth: 600, // For tablet constraint if needed
} as const;
