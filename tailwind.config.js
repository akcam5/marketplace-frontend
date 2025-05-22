module.exports = {
    content: [
      './components/**/*.{vue,js}',
      './layouts/**/*.vue',
      './pages/**/*.vue',
      './plugins/**/*.{js,ts}',
      './app.vue',
    ],
    theme: {
      extend: {
        colors: {
          'v2-background': '#F3F3F1',
          'v2-teal': '#71A1A4',
          'v2-teal-dark': '#5e8a8d',
          'v2-teal-shadow': '#568991',
          'v2-footer-bg': '#F0EDE9',
          'v2-success': '#008000',
          'v2-error': '#FF0000',
          'v2-warning': '#FFA500',
          'v2-info': '#0000FF'
        },
        fontFamily: {
          sans: ['Plus Jakarta Sans', 'sans-serif'],
        },
        ringColor: {
          DEFAULT: '#568991',
        },
        ringOpacity: {
          DEFAULT: '1',
        },
        outline: {
          teal: ['2px solid #568991', '1px'],
        },
      },
    },
    plugins: [
      function({ addBase }) {
        addBase({
          ':focus-visible': {
            'outline-color': '#568991',
          },
          '*, ::before, ::after': {
            '--tw-ring-color': '#568991',
          }
        })
      }
    ],
  }