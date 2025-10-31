/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		// include JS/TS/JSX/TSX and CSS so Tailwind's scanner finds classes used in components and in CSS @apply
		'./src/**/*.{js,ts,jsx,tsx,css}',
	],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#7C3AED',
					50: '#F3E8FF',
					100: '#E9D5FF',
					200: '#D8B4FE',
					300: '#C084FC',
					400: '#A855F7',
					500: '#9333EA',
					600: '#7C3AED',
					700: '#6D28D9',
					800: '#5B21B6',
					900: '#4C1D95',
				},
			},
			boxShadow: {
				glow: '0 0 20px rgba(124, 58, 237, 0.4)',
			},
			animation: {
				float: 'float 3s ease-in-out infinite',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-6px)' },
				},
			},
		},
	},
	plugins: [],
};
