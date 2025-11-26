/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#8B5CF6', // Electric Purple
                    dark: '#7C3AED',
                    light: '#A78BFA',
                },
                secondary: {
                    DEFAULT: '#06B6D4', // Cyan
                    dark: '#0891B2',
                    light: '#22D3EE',
                },
                accent: {
                    DEFAULT: '#EC4899', // Hot Pink
                    dark: '#DB2777',
                    light: '#F472B6',
                },
                success: '#84CC16', // Lime Green
                background: {
                    DEFAULT: '#0F172A', // Deep Navy
                    lighter: '#1E293B',
                    card: '#1E293B',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['Fira Code', 'monospace'],
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 3s ease-in-out infinite',
                'confetti': 'confetti 1s ease-out forwards',
                'slide-in': 'slideIn 0.3s ease-out',
                'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px #8B5CF6, 0 0 10px #8B5CF6' },
                    '100%': { boxShadow: '0 0 20px #8B5CF6, 0 0 30px #8B5CF6' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                confetti: {
                    '0%': { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    '100%': { transform: 'translateY(500px) rotate(720deg)', opacity: 0 },
                },
                slideIn: {
                    '0%': { transform: 'translateX(-100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
                    '50%': { opacity: 0.8, filter: 'brightness(1.2)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
    ],
}
