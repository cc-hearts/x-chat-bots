import { CATEGORY_IDS, type Bot, type CategoryId } from "../types/bot";

export type CategoryFilter = CategoryId | "all";

export interface BotFilterState {
  query: string;
  category: CategoryFilter;
  tags: string[];
}

type QueryValue = string | Array<string | null> | null | undefined;
export type RouteQuery = Record<string, QueryValue>;

function firstValue(value: QueryValue): string {
  if (Array.isArray(value)) return firstValue(value[0]);
  return typeof value === "string" ? value : "";
}

function isCategory(value: string): value is CategoryId {
  return (CATEGORY_IDS as readonly string[]).includes(value);
}

export function parseBotFilters(query: RouteQuery): BotFilterState {
  const category = firstValue(query.category);

  return {
    query: firstValue(query.q).trim(),
    category: isCategory(category) ? category : "all",
    tags: [...new Set(firstValue(query.tags).split(",").map((tag) => tag.trim()).filter(Boolean))],
  };
}

export function serializeBotFilters(state: BotFilterState): Record<string, string> {
  const query: Record<string, string> = {};

  if (state.query.trim()) query.q = state.query.trim();
  if (state.category !== "all") query.category = state.category;
  if (state.tags.length > 0) query.tags = state.tags.join(",");

  return query;
}

export function sameBotFilters(a: BotFilterState, b: BotFilterState): boolean {
  return (
    a.query === b.query &&
    a.category === b.category &&
    [...a.tags].sort().join(",") === [...b.tags].sort().join(",")
  );
}

export function filterBots(bots: Bot[], state: BotFilterState): Bot[] {
  const query = state.query.trim().toLocaleLowerCase();

  return bots.filter((bot) => {
    if (state.category !== "all" && bot.category !== state.category) return false;
    if (state.tags.length > 0 && !state.tags.some((tag) => bot.tags.includes(tag))) return false;

    if (!query) return true;

    return [
      bot.name,
      bot.nameEn,
      bot.summary,
      bot.summaryEn,
      bot.categoryName,
      bot.categoryNameEn,
      ...bot.tags,
    ]
      .join(" ")
      .toLocaleLowerCase()
      .includes(query);
  });
}
