/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f4ff',
                    100: '#e0eaff',
                    200: '#c7d7fd',
                    300: '#a4bbfb',
                    400: '#7b95f6',
                    500: '#5a6ef0',
                    600: '#4450e4',
                    700: '#3740ca',
                    800: '#2f35a3',
                    900: '#2c3282',
                },
                gold: {
                    300: '#f6d860',
                    400: '#f0c843',
                    500: '#d4a017',
                    600: '#b8870a',
                },
                dark: {
                    900: '#0a0b14',
                    800: '#10111f',
                    700: '#181929',
                    600: '#232438',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'hero-gradient': 'linear-gradient(135deg, #0a0b14 0%, #181929 50%, #2c3282 100%)',
                'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
                'gold-gradient': 'linear-gradient(135deg, #f6d860, #d4a017)',
            },
        },
    },
    plugins: [],
}
