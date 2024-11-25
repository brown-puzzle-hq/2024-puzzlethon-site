import { type Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.tsx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", ...fontFamily.sans],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        perwinkle: "#B8CDE4",
        moon: "#F4DDA5",
        "dark-gray": "#516E83",
        darkblue: "#332f4a",
        otherblue: "#433e61",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
