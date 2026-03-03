import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        chinese: ["Noto Sans SC", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          light: "hsl(var(--primary-light))",
          dark: "hsl(var(--primary-dark))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          light: "hsl(var(--secondary-light))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          light: "hsl(var(--accent-light))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Extended palette
        atlantic: {
          900: "hsl(210, 70%, 10%)",
          800: "hsl(210, 68%, 16%)",
          700: "hsl(210, 66%, 22%)",
          600: "hsl(210, 65%, 28%)",
          500: "hsl(210, 60%, 36%)",
          400: "hsl(210, 55%, 48%)",
          300: "hsl(210, 50%, 62%)",
          200: "hsl(210, 45%, 78%)",
          100: "hsl(210, 40%, 92%)",
        },
        gold: {
          700: "hsl(38, 65%, 32%)",
          600: "hsl(38, 62%, 42%)",
          500: "hsl(38, 62%, 52%)",
          400: "hsl(38, 70%, 62%)",
          300: "hsl(38, 72%, 72%)",
          100: "hsl(38, 65%, 94%)",
        },
        sand: {
          900: "hsl(36, 20%, 20%)",
          800: "hsl(36, 19%, 28%)",
          700: "hsl(36, 18%, 40%)",
          600: "hsl(36, 17%, 50%)",
          500: "hsl(36, 16%, 60%)",
          400: "hsl(36, 17%, 70%)",
          300: "hsl(36, 18%, 80%)",
          200: "hsl(36, 20%, 88%)",
          100: "hsl(36, 22%, 95%)",
          50:  "hsl(36, 22%, 98%)",
        },
        emerald: {
          700: "hsl(155, 48%, 22%)",
          600: "hsl(155, 45%, 30%)",
          500: "hsl(155, 42%, 38%)",
          400: "hsl(155, 40%, 50%)",
          100: "hsl(155, 35%, 92%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        nav: "var(--shadow-nav)",
        gold: "var(--shadow-gold)",
      },
      backgroundImage: {
        "gradient-hero": "var(--gradient-hero)",
        "gradient-primary": "var(--gradient-primary)",
        "gradient-gold": "var(--gradient-gold)",
        "gradient-section": "var(--gradient-section)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "line-grow": {
          from: { width: "0" },
          to: { width: "100%" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsl(38 62% 52% / 0.3)" },
          "50%": { boxShadow: "0 0 0 8px hsl(38 62% 52% / 0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.7s ease both",
        "fade-in": "fade-in 0.5s ease both",
        "line-grow": "line-grow 0.8s ease both",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
