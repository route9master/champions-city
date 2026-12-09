import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: { DEFAULT: '#350B00', 2: '#4A1708', tone: '#5C2614', deep: '#240700' },
        vermilion: { DEFAULT: '#CC3C17', tone: '#E2704A' },
        champagne: { DEFAULT: '#C9AE86', soft: '#E6D8C2' },
        forest: { DEFAULT: '#0F2C25', tone: '#2C5045' },
        umber: { DEFAULT: '#4F2F1A', tone: '#7A5638' },
        sand: { DEFAULT: '#BFA67F', tone: '#D6C3A2' },
        slate: { DEFAULT: '#5D5C5A', tone: '#8A8986' },
        ink: { DEFAULT: '#1D1613', soft: '#4B403A', mute: '#7C716A' },
        paper: { DEFAULT: '#FFFFFF', warm: '#F6F2EC', line: '#E4DDD3' },
      },
      fontFamily: {
        sans: ['NanumSquareRound', '"Pretendard Variable"', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        num: ['"Pretendard Variable"', 'Pretendard', '-apple-system', 'system-ui', 'sans-serif'],
        serif: ['"Libre Caslon Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: { tightest: '-0.04em' },
      maxWidth: { site: '1320px' },
    },
  },
  plugins: [],
};
export default config;
