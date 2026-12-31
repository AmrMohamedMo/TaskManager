// Generated from the Stitch design export by scripts/generate-tailwind-config.mjs.
// Do not edit by hand: change the design, then re-run the script.
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

const config = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3525CD',
        'on-primary': '#FFFFFF',
        'primary-container': '#4F46E5',
        'on-primary-container': '#FFFFFF',
        secondary: '#58579B',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#E2DFFF',
        'on-secondary-container': '#140F54',
        tertiary: '#7E3000',
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#FFDBCC',
        'on-tertiary-container': '#351000',
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
        'error-container': '#FFDAD6',
        'on-error-container': '#93000A',
        success: '#006D30',
        'on-success': '#FFFFFF',
        'success-container': '#C5FFCA',
        'on-success-container': '#00210A',
        warning: '#9B4500',
        'on-warning': '#FFFFFF',
        'warning-container': '#FFDBCA',
        'on-warning-container': '#331200',
        info: '#2151DA',
        'on-info': '#FFFFFF',
        'info-container': '#DCE1FF',
        'on-info-container': '#001551',
        background: '#FCF8FF',
        'on-background': '#1B1B24',
        surface: '#FCF8FF',
        'surface-dim': '#DCD8E5',
        'surface-bright': '#FCF8FF',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#F5F2FF',
        'surface-container': '#F0ECF9',
        'surface-container-high': '#EAE6F4',
        'surface-container-highest': '#E4E1EE',
        'on-surface': '#1B1B24',
        'surface-variant': '#E3E0F4',
        'on-surface-variant': '#464555',
        outline: '#777587',
        'outline-variant': '#C7C4D8',
        'inverse-surface': '#302F39',
        'inverse-on-surface': '#F3EFFC',
        'inverse-primary': '#C3C0FF',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '40px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['"Inter"', 'sans-serif'],
        headline: ['"Inter"', 'sans-serif'],
        title: ['"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        label: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': [
          '36px',
          {
            lineHeight: '44px',
            letterSpacing: '-0.5px',
            fontWeight: '700',
          },
        ],
        'display-lg-mobile': [
          '28px',
          {
            lineHeight: '36px',
            letterSpacing: '-0.25px',
            fontWeight: '700',
          },
        ],
        'headline-lg': [
          '28px',
          {
            lineHeight: '36px',
            letterSpacing: '-0.25px',
            fontWeight: '600',
          },
        ],
        'headline-md': [
          '22px',
          {
            lineHeight: '28px',
            letterSpacing: '-0.15px',
            fontWeight: '600',
          },
        ],
        'title-lg': [
          '18px',
          {
            lineHeight: '24px',
            letterSpacing: '0px',
            fontWeight: '600',
          },
        ],
        'title-md': [
          '16px',
          {
            lineHeight: '22px',
            letterSpacing: '0px',
            fontWeight: '600',
          },
        ],
        'body-lg': [
          '16px',
          {
            lineHeight: '24px',
            letterSpacing: '0px',
            fontWeight: '400',
          },
        ],
        'body-md': [
          '14px',
          {
            lineHeight: '20px',
            letterSpacing: '0px',
            fontWeight: '400',
          },
        ],
        'body-sm': [
          '12px',
          {
            lineHeight: '16px',
            letterSpacing: '0.1px',
            fontWeight: '400',
          },
        ],
        'label-lg': [
          '14px',
          {
            lineHeight: '20px',
            letterSpacing: '0px',
            fontWeight: '500',
          },
        ],
        'label-md': [
          '12px',
          {
            lineHeight: '16px',
            letterSpacing: '0.1px',
            fontWeight: '500',
          },
        ],
        'label-sm': [
          '12px',
          {
            lineHeight: '14px',
            letterSpacing: '0.2px',
            fontWeight: '500',
          },
        ],
        'mono-sm': [
          '12px',
          {
            lineHeight: '16px',
            letterSpacing: '0px',
            fontWeight: '500',
          },
        ],
      },
      transitionDuration: {
        'state-change': '100ms',
        'surface-enter': '200ms',
        'surface-exit': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};

export default { ...config, plugins: [forms, containerQueries] };
