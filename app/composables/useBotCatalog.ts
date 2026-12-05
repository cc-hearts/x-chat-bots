import { computed } from "vue";
import data from "../data/bots.json";
import type { Bot, BotCatalog, BotCategory, CategoryId } from "../types/bot";

const catalog = data as unknown as BotCatalog;

export function useBotCatalog() {
  const categories = computed<BotCategory[]>(() => catalog.categories);
  const bots = computed<Bot[]>(() => catalog.categories.flatMap((category) => category.bots));
  const tags = computed<string[]>(() =>
    [...new Set(bots.value.flatMap((bot) => bot.tags))].sort((a, b) => a.localeCompare(b)),
  );

  function categoryName(category: CategoryId): string {
    return catalog.categories.find((item) => item.id === category)?.name ?? category;
  }

  function botById(id: string): Bot | undefined {
    return catalog.categories.flatMap((category) => category.bots).find((bot) => bot.id === id);
  }

  return {
    catalog,
    categories,
    bots,
    tags,
    categoryName,
    botById,
  };
}
