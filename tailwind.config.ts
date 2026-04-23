import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
      },
      colors: {
        velas: {
          DEFAULT: '#0056a4',
          hover: '#0072d6',
          light: '#007bff',
          deep: '#002d5a',
          darker: '#001a36'
        },
        ink: {
          base: '#000000',
          dark: '#060d1a',
          panel: '#08111f'
        },
        glass: {
          card: 'rgba(255,255,255,0.03)',
          border: 'rgba(255,255,255,0.08)',
          input: 'rgba(255,255,255,0.05)',
          'input-focus': 'rgba(255,255,255,0.08)',
          hover: 'rgba(255,255,255,0.06)'
        },
        info: {
          bg: 'rgba(0,86,164,0.08)',
          border: 'rgba(0,86,164,0.25)'
        },
        text: {
          primary: 'rgba(255,255,255,0.90)',
          secondary: 'rgba(255,255,255,0.55)',
          muted: 'rgba(255,255,255,0.35)',
          label: 'rgba(255,255,255,0.40)',
          footer: 'rgba(255,255,255,0.15)'
        },
        state: {
          success: '#6ad48a',
          error: '#e05050'
        }
      },
      borderRadius: {
        card: '28px',
        btn: '12px',
        sm2: '8px'
      },
      letterSpacing: {
        wider2: '0.12em',
        wider3: '0.16em',
        widest2: '0.22em'
      },
      boxShadow: {
        card: '0 40px 100px rgba(0,0,0,0.8)',
        velas: '0 8px 24px rgba(0,86,164,0.5)',
        'velas-hover': '0 14px 32px rgba(0,86,164,0.55)',
        soft: '0 4px 24px rgba(0,0,0,0.4)'
      },
      backdropBlur: {
        glass: '35px'
      },
      keyframes: {
        pulseBlob: {
          '0%': { transform: 'translate(0,0) scale(1)', opacity: '0.3' },
          '100%': { transform: 'translate(80px,40px) scale(1.2)', opacity: '0.5' }
        },
        lightSweep: {
          '0%': { left: '-60%' },
          '20%': { left: '120%' },
          '100%': { left: '120%' }
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        pulseBlob: 'pulseBlob 12s ease-in-out infinite alternate',
        lightSweep: 'lightSweep 4s infinite',
        fadeUp: 'fadeUp .35s ease-out both'
      }
    }
  },
  plugins: []
};

export default config;
