/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				'space-black': '#0A0A0B',
				'warm-white': '#F2F0EB',
				'rocket-orange': '#E8641E',
				surface: '#0A0A0B',
				'on-surface': '#F2F0EB',
				primary: '#E8641E',
				'on-primary': '#0A0A0B'
			},
			borderRadius: {
				sm: '4px',
				DEFAULT: '6px',
				md: '8px',
				lg: '12px',
				full: '9999px'
			},
			spacing: {
				'gutter-xs': '4px',
				'gutter-sm': '8px',
				'gutter-md': '16px',
				'gutter-lg': '24px',
				'gutter-xl': '32px',
				section: '96px',
				'page-margin': '48px'
			},
			fontFamily: {
				display: ['"Manrope"', 'sans-serif'],
				headline: ['"Manrope"', 'sans-serif'],
				body: ['"Manrope"', 'sans-serif'],
				label: ['"Manrope"', 'sans-serif']
			},
			fontSize: {
				'display-lg': ['64px', { lineHeight: '70px', letterSpacing: '-1.5px', fontWeight: '600' }],
				'display-lg-mobile': [
					'32px',
					{ lineHeight: '38px', letterSpacing: '-0.75px', fontWeight: '600' }
				],
				'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.8px', fontWeight: '600' }],
				'headline-lg-mobile': [
					'28px',
					{ lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '600' }
				],
				'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.3px', fontWeight: '600' }],
				'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '300' }],
				'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '300' }],
				'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '600' }],
				'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '1.2px', fontWeight: '600' }]
			},
			transitionDuration: {
				'state-change': '150ms'
			},
			transitionDelay: {
				'state-change': '0ms'
			},
			transitionTimingFunction: {
				'state-change': 'ease-out'
			}
		}
	},
	plugins: []
};
