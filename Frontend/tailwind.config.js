/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Poppins'", "sans-serif"], // modern and friendly
        body: ["'Inter'", "sans-serif"], // clean and readable
      },
      colors: {
        primary: "#F0F9FF",      // light blue background — calm
        primaryDark: "#0F172A",  // deep navy — text / dark mode bg
        secondary: "#3B82F6",    // bright blue — links, buttons
        accent: "#10B981",       // soft green — highlights, success
        neutral: "#E0F2FE",      // pale blue — section backgrounds
        textPrimary: "#0F172A",  // dark navy — main text
        textSecondary: "#1E3A8A",// deep blue — subtext
        success: "#10B981",      // green tone — positive states
        error: "#2563EB",        // keep in palette — alert but friendly
      },
    },
  },
  plugins: [],
};
