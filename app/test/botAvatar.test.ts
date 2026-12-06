import { describe, expect, it } from "vitest";
import { renderBotAvatarDataUri } from "../utils/botAvatar";

describe("bot avatar", () => {
  it("renders a deterministic SVG data URI for a seed", () => {
    const first = renderBotAvatarDataUri("code-reviewer", { sizePx: 96 });
    const second = renderBotAvatarDataUri("code-reviewer", { sizePx: 96 });

    expect(first).toBe(second);
    expect(first).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
    expect(decodeURIComponent(first.split(",")[1] ?? "")).toContain("<svg");
  });

  it("renders different avatars for different seeds", () => {
    const reviewer = renderBotAvatarDataUri("code-reviewer", { sizePx: 96 });
    const writer = renderBotAvatarDataUri("technical-writer", { sizePx: 96 });

    expect(reviewer).not.toBe(writer);
  });
});
