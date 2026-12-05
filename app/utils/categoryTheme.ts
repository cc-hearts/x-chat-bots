import type { CategoryId } from "../types/bot";

interface CategoryTheme {
  avatar: string;
  badge: string;
  glow: string;
}

export const categoryTheme: Record<CategoryId, CategoryTheme> = {
  engineering: {
    avatar: "bg-sky-200 text-sky-950 dark:bg-sky-400/20 dark:text-sky-200",
    badge: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200",
    glow: "from-sky-400/15",
  },
  writing: {
    avatar: "bg-violet-200 text-violet-950 dark:bg-violet-400/20 dark:text-violet-200",
    badge: "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200",
    glow: "from-violet-400/15",
  },
  product: {
    avatar: "bg-amber-200 text-amber-950 dark:bg-amber-400/20 dark:text-amber-200",
    badge: "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-200",
    glow: "from-amber-400/15",
  },
  data: {
    avatar: "bg-cyan-200 text-cyan-950 dark:bg-cyan-400/20 dark:text-cyan-200",
    badge: "bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200",
    glow: "from-cyan-400/15",
  },
  content: {
    avatar: "bg-rose-200 text-rose-950 dark:bg-rose-400/20 dark:text-rose-200",
    badge: "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200",
    glow: "from-rose-400/15",
  },
  productivity: {
    avatar: "bg-emerald-200 text-emerald-950 dark:bg-emerald-400/20 dark:text-emerald-200",
    badge: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200",
    glow: "from-emerald-400/15",
  },
};
