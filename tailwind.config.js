const { resolve } = require('path')

// Tailwind's settings for the site. Tailwind writes the CSS for a class only
// when it reads the class's name in one of the files listed in `content`.
module.exports = {
  // The components and layouts, and the maps in utils/dashi.js that turn an
  // input's value into classes.
  content: [
    resolve(__dirname, 'components/**/*.vue'),
    resolve(__dirname, 'layouts/**/*.vue'),
    resolve(__dirname, 'utils/dashi.js'),
  ],

  theme: {
    extend: {
      // The colours are named by what they are for, as Dashi's components
      // name them. A site with its own palette changes these, and every
      // component follows.
      colors: {
        background: '#f8f3ea',
        foreground: '#2a231c',
        card: { DEFAULT: '#ffffff', foreground: '#2a231c' },
        primary: { DEFAULT: '#a5341c', foreground: '#ffffff' },
        secondary: { DEFAULT: '#33543a', foreground: '#ffffff' },
        accent: { DEFAULT: '#f3d9a4', foreground: '#2a231c' },
        muted: { DEFAULT: '#efe6d8', foreground: '#5c5146' },
        line: '#e0d5c3',
      },
      // The reader's own system fonts: a serif for headings, a sans for the
      // rest.
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        serif: ['ui-serif', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
      },
    },
  },
}
