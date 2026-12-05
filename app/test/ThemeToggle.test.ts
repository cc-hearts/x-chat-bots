import { mount } from "@vue/test-utils";
import { reactive } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import ThemeToggle from "../components/ThemeToggle.vue";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ThemeToggle", () => {
  it("updates the color mode preference", async () => {
    const colorMode = reactive({ preference: "system" });
    vi.stubGlobal("useColorMode", () => colorMode);

    const wrapper = mount(ThemeToggle);
    const dark = wrapper.get("button[aria-label='深色']");

    expect(dark.attributes("aria-pressed")).toBe("false");
    await dark.trigger("click");
    expect(colorMode.preference).toBe("dark");
    expect(dark.attributes("aria-pressed")).toBe("true");
  });
});
