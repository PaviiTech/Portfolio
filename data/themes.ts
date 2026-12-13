export type ThemeKey = "navy" | "emerald" | "coral" | "light";

export interface ThemeConfig {
  label: string;
  dot: string;
  pageBg: string;
  navBg: string;
  heroBg: string;
  altSectionBg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  accentText: string;
  accentBg: string;
  accentBtnText: string;
  ringOuter: string;
  ringInner: string;
  portraitGrad: string;
  badgeBg: string;
}

export const THEMES: Record<ThemeKey, ThemeConfig> = {
  navy: {
    label: "Navy + Cyan",
    dot: "bg-cyan-400",
    pageBg: "bg-[#070d19] text-white",
    navBg: "bg-[#070d19]/85 border-cyan-500/15",
    heroBg: "bg-[radial-gradient(circle_at_72%_45%,rgba(6,182,212,0.28)_0%,rgba(15,23,42,0.8)_45%,#070d19_85%)]",
    altSectionBg: "bg-[#0b1324]",
    cardBg: "bg-[#101b33]",
    cardBorder: "border-cyan-500/20 hover:border-cyan-400/60",
    textPrimary: "text-white",
    textSecondary: "text-slate-300",
    accentText: "text-cyan-400",
    accentBg: "bg-cyan-400 hover:bg-cyan-300 shadow-cyan-400/30",
    accentBtnText: "text-slate-950",
    ringOuter: "border-cyan-400/40",
    ringInner: "border-sky-300/50",
    portraitGrad: "from-cyan-500 via-blue-600 to-indigo-600 shadow-cyan-500/40",
    badgeBg: "bg-cyan-400/15 text-cyan-300",
  },
  emerald: {
    label: "Obsidian + Emerald",
    dot: "bg-emerald-400",
    pageBg: "bg-[#060908] text-white",
    navBg: "bg-[#060908]/85 border-emerald-500/15",
    heroBg: "bg-[radial-gradient(circle_at_72%_45%,rgba(16,185,129,0.26)_0%,rgba(6,24,18,0.8)_45%,#060908_85%)]",
    altSectionBg: "bg-[#0b100e]",
    cardBg: "bg-[#111916]",
    cardBorder: "border-emerald-500/20 hover:border-emerald-400/60",
    textPrimary: "text-white",
    textSecondary: "text-zinc-300",
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-400 hover:bg-emerald-300 shadow-emerald-400/30",
    accentBtnText: "text-zinc-950",
    ringOuter: "border-emerald-400/40",
    ringInner: "border-lime-300/50",
    portraitGrad: "from-emerald-500 via-teal-600 to-green-700 shadow-emerald-500/40",
    badgeBg: "bg-emerald-400/15 text-emerald-300",
  },
  coral: {
    label: "Slate + Coral",
    dot: "bg-orange-400",
    pageBg: "bg-[#121013] text-white",
    navBg: "bg-[#121013]/85 border-orange-500/15",
    heroBg: "bg-[radial-gradient(circle_at_72%_45%,rgba(249,115,22,0.28)_0%,rgba(39,23,28,0.75)_45%,#121013_85%)]",
    altSectionBg: "bg-[#18151a]",
    cardBg: "bg-[#211d24]",
    cardBorder: "border-orange-500/20 hover:border-orange-400/60",
    textPrimary: "text-white",
    textSecondary: "text-stone-300",
    accentText: "text-orange-400",
    accentBg: "bg-gradient-to-r from-orange-400 to-rose-400 hover:opacity-95 shadow-orange-500/30",
    accentBtnText: "text-slate-950",
    ringOuter: "border-orange-400/40",
    ringInner: "border-rose-400/50",
    portraitGrad: "from-orange-500 via-rose-500 to-amber-500 shadow-orange-500/40",
    badgeBg: "bg-orange-400/15 text-orange-300",
  },
  light: {
    label: "Snow + Royal Blue",
    dot: "bg-blue-600",
    pageBg: "bg-slate-50 text-slate-900",
    navBg: "bg-white/85 border-slate-200",
    heroBg: "bg-[radial-gradient(circle_at_72%_45%,rgba(37,99,235,0.14)_0%,rgba(239,246,255,0.9)_45%,#f8fafc_85%)]",
    altSectionBg: "bg-white",
    cardBg: "bg-slate-50 shadow-sm",
    cardBorder: "border-slate-200 hover:border-blue-500/60",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-600",
    accentText: "text-blue-600",
    accentBg: "bg-blue-600 hover:bg-blue-700 shadow-blue-600/25",
    accentBtnText: "text-white",
    ringOuter: "border-blue-500/35",
    ringInner: "border-indigo-400/45",
    portraitGrad: "from-blue-600 via-indigo-500 to-sky-400 shadow-blue-500/30",
    badgeBg: "bg-blue-100 text-blue-700",
  },
};
