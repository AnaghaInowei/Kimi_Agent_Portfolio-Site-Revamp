// ============================================
// Inowei Design System — Tailwind CSS Config (v1.1.0)
// Dark mode only. Accent: Rich Crimson.
// Usage: extend your tailwind.config.js with this
// ============================================
// const { inoweiTheme } = require('./tailwind-tokens');
// module.exports = { theme: { extend: inoweiTheme } };

const inoweiTheme = {
  colors: {
    bg: {
      primary: '#0A0A0B',
      surface: '#141416',
      elevated: '#1A1A1E',
      overlay: 'rgba(10, 10, 11, 0.85)',
    },
    border: {
      DEFAULT: '#27272A',
      hover: '#3F3F46',
      subtle: 'rgba(255, 255, 255, 0.05)',
    },
    text: {
      primary: '#F5F5F5',
      secondary: '#A1A1AA',
      muted: '#71717A',
      inverse: '#0A0A0B',
    },
    accent: {
      DEFAULT: '#D94F4F',
      hover: '#B83A3A',
      light: '#E87373',
      glow: 'rgba(217, 79, 79, 0.15)',
      'glow-strong': 'rgba(217, 79, 79, 0.3)',
      bg: 'rgba(217, 79, 79, 0.08)',
    },
    amber: {
      DEFAULT: '#F59E0B',
      bg: 'rgba(245, 158, 11, 0.1)',
    },
    emerald: {
      DEFAULT: '#10B981',
      bg: 'rgba(16, 185, 129, 0.1)',
    },
    rose: {
      DEFAULT: '#F43F5E',
      bg: 'rgba(244, 63, 94, 0.1)',
    },
    sky: {
      DEFAULT: '#0EA5E9',
      bg: 'rgba(14, 165, 233, 0.1)',
    },
  },

  fontFamily: {
    display: ["'Space Grotesk'", 'system-ui', '-apple-system', 'sans-serif'],
    body: ["'Inter'", 'system-ui', '-apple-system', 'sans-serif'],
    mono: ["'JetBrains Mono'", "'Fira Code'", 'monospace'],
  },

  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '2.75rem',
    '6xl': '3.5rem',
  },

  borderRadius: {
    sm: '6px',
    md: '10px',
    lg: '12px',
    xl: '16px',
    '2xl': '20px',
  },

  boxShadow: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
    md: '0 4px 12px rgba(0, 0, 0, 0.3)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.3)',
    xl: '0 20px 40px rgba(0, 0, 0, 0.3)',
    glow: '0 0 30px rgba(217, 79, 79, 0.3)',
  },

  transitionTimingFunction: {
    out: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  spacing: {
    'container': '1200px',
    'section': '120px',
    'section-mobile': '80px',
    'nav': '72px',
  },

  zIndex: {
    base: '1',
    dropdown: '10',
    sticky: '50',
    nav: '100',
    overlay: '200',
    modal: '300',
    toast: '400',
  },
};

module.exports = { inoweiTheme };
