import { describe, expect, it } from "vitest";
import {
  filterBots,
  parseBotFilters,
  sameBotFilters,
  serializeBotFilters,
} from "../utils/botFilters";
import { reviewerBot, writerBot } from "./fixtures";

describe("bot filters", () => {
  it("parses defaults and valid query parameters", () => {
    expect(parseBotFilters({})).toEqual({ query: "", category: "all", tags: [] });
    expect(
      parseBotFilters({ q: " security ", category: "engineering", tags: "code-review, security,code-review" }),
    ).toEqual({ query: "security", category: "engineering", tags: ["code-review", "security"] });
  });

  it("ignores invalid categories and empty tags", () => {
    expect(parseBotFilters({ category: "unknown", tags: " , " })).toEqual({
      query: "",
      category: "all",
      tags: [],
    });
  });

  it("serializes only active filters", () => {
    expect(serializeBotFilters({ query: "", category: "all", tags: [] })).toEqual({});
    expect(
      serializeBotFilters({ query: "架构", category: "engineering", tags: ["architecture", "trade-offs"] }),
    ).toEqual({ q: "架构", category: "engineering", tags: "architecture,trade-offs" });
  });

  it("filters by query, category, and any selected tag", () => {
    const bots = [reviewerBot, writerBot];

    expect(filterBots(bots, { query: "安全", category: "all", tags: [] })).toEqual([reviewerBot]);
    expect(filterBots(bots, { query: "", category: "writing", tags: [] })).toEqual([writerBot]);
    expect(filterBots(bots, { query: "", category: "all", tags: ["clarity"] })).toEqual([writerBot]);
    expect(filterBots(bots, { query: "", category: "all", tags: ["security", "clarity"] })).toEqual([
      reviewerBot,
      writerBot,
    ]);
  });

  it("searches English names, summaries, and category names", () => {
    const bots = [reviewerBot, writerBot];

    expect(filterBots(bots, { query: "Code Reviewer", category: "all", tags: [] })).toEqual([reviewerBot]);
    expect(filterBots(bots, { query: "Technical Writing", category: "all", tags: [] })).toEqual([writerBot]);
  });

  it("compares tag sets independent of order", () => {
    expect(
      sameBotFilters(
        { query: "", category: "all", tags: ["a", "b"] },
        { query: "", category: "all", tags: ["b", "a"] },
      ),
    ).toBe(true);
  });
});
