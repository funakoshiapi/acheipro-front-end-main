/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'white': '#fefeff',
        'headerColor': '#fcfaee',
        'buttomColor': '#fef04b',
        'featureColor': '#f4f0e0',
        'focusColor': '#fff0ba',
        'grayColor': '#f5f4f4',
        'buttomFocus': '#fef693'
      },
    },

  },
  plugins: [
    
  ],

}

