/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blushPink: "#F9D5D3",
        cream: "#FFF5E4",
        softGold: "#D4AF7F",
        pastelPink: "#FADCD9",
        pastelCream: "#FFF8E7",
        pastelSoftGold: "#E6C79C",
        pinkAccent: "#F47C7C",
        goldAccent: "#CBA135"
      },
      boxShadow: {
        soft: "0 10px 15px rgba(244, 124, 124, 0.3)",
        softDark: "0 10px 15px rgba(212, 175, 127, 0.3)"
      },
      borderRadius: {
        "2xl": "1rem"
      },
      fontFamily: {
        body: ['"Poppins"', "sans-serif"],
        heading: ['"Playfair Display"', "serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        fadeInUp: "fadeInUp 1s ease forwards"
      }
    }
  },
  plugins: [],
}
