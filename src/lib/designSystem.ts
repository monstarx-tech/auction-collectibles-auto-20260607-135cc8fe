export const designSystem = {
  colors: {
    bg: "#07090D",
    text: "#F5F3EE",
    accent: "#D4A24F",
    secondary: "#1B2833",
    cardBg: "#0C111A",
    borderMuted: "rgba(212, 162, 79, 0.15)", // translucent gold
    goldGlow: "rgba(212, 162, 79, 0.4)",
    overlay: "rgba(7, 9, 13, 0.85)"
  },
  fonts: {
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Source Sans 3', system-ui, sans-serif"
  },
  typography: {
    h1: "font-display text-4xl md:text-6xl font-light tracking-wide",
    h2: "font-display text-3xl md:text-5xl font-light tracking-wide text-accent",
    h3: "font-display text-xl md:text-2xl font-normal tracking-wide text-[#F5F3EE]",
    body: "font-body text-base text-[#F5F3EE]/80 leading-relaxed",
    caption: "font-body text-xs uppercase tracking-widest text-[#D4A24F]"
  },
  spacing: {
    sectionPadding: "py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto",
    gridGap: "gap-6 md:gap-8"
  }
};
