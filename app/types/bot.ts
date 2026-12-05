export const CATEGORY_IDS = [
  "engineering",
  "writing",
  "product",
  "data",
  "content",
  "productivity",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Bot {
  id: string;
  name: string;
  nameEn: string;
  summary: string;
  summaryEn: string;
  category: CategoryId;
  categoryName: string;
  categoryNameEn: string;
  tags: string[];
  language: string;
  version: string;
  soul: string;
  soulEn: string;
  path: string;
}

export interface BotCategory {
  id: CategoryId;
  name: string;
  nameEn: string;
  bots: Bot[];
}

export interface BotCatalog {
  schemaVersion: number;
  generatedFrom: string;
  categories: BotCategory[];
}
