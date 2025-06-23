// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#212121',
        'dark-light': '#323232',
        accent: '#0D7377',
        highlight: '#14FFEC',
      },
      fontFamily: {
        poppins: 'var(--font-poppins)',
      },
    },
  },
};
