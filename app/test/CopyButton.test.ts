import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import CopyButton from "../components/CopyButton.vue";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("CopyButton", () => {
  it("copies text and shows success feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    const wrapper = mount(CopyButton, { props: { text: "SOUL content" } });
    await wrapper.get("button").trigger("click");
    await flushPromises();

    expect(writeText).toHaveBeenCalledWith("SOUL content");
    expect(wrapper.text()).toContain("已复制");
    expect(wrapper.get("button").attributes("disabled")).toBeDefined();
  });

  it("shows failure feedback when clipboard access fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    const wrapper = mount(CopyButton, { props: { text: "SOUL content" } });
    await wrapper.get("button").trigger("click");
    await flushPromises();

    expect(wrapper.text()).toContain("复制失败");
  });
});
