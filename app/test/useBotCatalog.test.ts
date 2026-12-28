import { describe, expect, it } from "vitest";
import { useBotCatalog } from "../composables/useBotCatalog";

describe("useBotCatalog", () => {
  it("finds a bot by id and returns undefined for unknown ids", () => {
    const { botById, bots } = useBotCatalog();

    expect(bots.value).toHaveLength(16);
    expect(botById("code-reviewer")?.name).toBe("代码审查官");
    expect(botById("code-reviewer")?.nameEn).toBe("Code Reviewer");
    expect(botById("code-reviewer")?.soulEn).toContain("## Role");
    expect(botById("dependency-upgrade-assistant")?.nameEn).toBe("Dependency Upgrade Assistant");
    expect(botById("full-stack-engineer")?.name).toBe("全栈工程师");
    expect(botById("extreme-engineer")?.name).toBe("极限工程专家");
    expect(botById("prompt-empiricist")?.name).toBe("提示词实证专家");
    expect(botById("candid-companion")?.name).toBe("说人话伙伴");
    expect(botById("missing-bot")).toBeUndefined();
  });
});
