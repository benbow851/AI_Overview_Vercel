/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NerdOptimize Brand Colors
        'navy': '#1d252d',          // Navy Black (50% usage)
        'calming-blue': '#4d62a7',  // Calming Blue (28% usage)
        'smoky-cloud': '#dfe6ef',   // Smoky Cloud (15% usage)
        'eggshells': '#d9d4c8',     // Eggshells (7% usage)
        
        // Secondary colors (optional, for specific use cases)
        'nerd-red': '#bf415c',
        'nerd-yellow': '#e8cb5a',
        'nerd-green': '#add099',
        'nerd-orange': '#f7991a',
        'nerd-teal': '#44a2a5',
      },
      fontFamily: {
        // NerdOptimize Typography
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        // For Thai text (if needed)
        thai: ['Mitr', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Consistent rounded corners
        'nerd': '12px',
      },
      boxShadow: {
        // Subtle shadows for depth
        'nerd': '0 2px 8px rgba(29, 37, 45, 0.1)',
        'nerd-hover': '0 4px 12px rgba(29, 37, 45, 0.15)',
      },
      transitionDuration: {
        // Smooth transitions
        'nerd': '300ms',
      },
    },
  },
  plugins: [],
}

