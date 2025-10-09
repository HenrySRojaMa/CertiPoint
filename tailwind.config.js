/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  safelist: [
    {
      pattern: /^(?:sm:|md:|lg:|xl:|2xl:)?(?:col-span|grid)-.+$/,
      variants: ['sm', 'md', 'lg', 'xl', '2xl'],
    },
    {
      pattern: /^(?:hover:|focus:|active:)?(?:col-span|grid)-.+$/,
      variants: ['hover', 'focus', 'active'],
    }
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: ["light", "dark"],
  },
}

