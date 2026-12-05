import { describe, expect, it } from "vitest";
import { useBotCatalog } from "../composables/useBotCatalog";

describe("useBotCatalog", () => {
  it("finds a bot by id and returns undefined for unknown ids", () => {
    const { botById, bots } = useBotCatalog();

    expect(bots.value).toHaveLength(10);
    expect(botById("code-reviewer")?.name).toBe("代码审查官");
    expect(botById("missing-bot")).toBeUndefined();
  });
});
