import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import LanguageToggle from "../components/LanguageToggle.vue";
import { useLocale } from "../composables/useLocale";

afterEach(() => {
  useLocale().setLocale("zh-CN");
});

describe("LanguageToggle", () => {
  it("switches the locale and persists the preference", async () => {
    const { locale, setLocale } = useLocale();
    setLocale("en");

    const wrapper = mount(LanguageToggle);
    const chinese = wrapper.get("button[aria-label='中文']");

    expect(chinese.attributes("aria-pressed")).toBe("false");
    await chinese.trigger("click");
    expect(locale.value).toBe("zh-CN");
    expect(localStorage.getItem("x-chat-bots-locale")).toBe("zh-CN");
  });
});
