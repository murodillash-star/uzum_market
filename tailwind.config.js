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
                    DEFAULT: '#7000FF', // Uzum Purple
                    hover: '#5900CC',
                    light: '#E5CCFF',
                    50: '#F3E5FF',
                },
                secondary: '#F4F5F7',
                dark: '#1F2026',
                gray: {
                    100: '#F4F5F7',
                    200: '#EAEAEA',
                    300: '#D1D1D6',
                    400: '#9999A1',
                    500: '#76767E',
                    800: '#1F2026'
                }
            },
            container: {
                center: true,
                padding: '1rem',
                screens: {
                    sm: '640px',
                    md: '768px',
                    lg: '1024px',
                    xl: '1240px',
                    '2xl': '1440px',
                },
            },
            borderRadius: {
                'xl': '12px',
                '2xl': '16px',
                '3xl': '24px',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 2px 10px rgba(0, 0, 0, 0.03)',
                'card': '0 4px 20px rgba(0, 0, 0, 0.05)',
                'hover': '0 10px 25px rgba(0, 0, 0, 0.08)',
            }
        },
    },
    plugins: [],
}
