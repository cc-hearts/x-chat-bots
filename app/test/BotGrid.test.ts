import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BotCard from "../components/BotCard.vue";
import BotGrid from "../components/BotGrid.vue";
import { reviewerBot, writerBot } from "./fixtures";

describe("BotGrid", () => {
  it("renders a card for each bot", () => {
    const wrapper = mount(BotGrid, { props: { bots: [reviewerBot, writerBot] } });

    expect(wrapper.findAllComponents(BotCard)).toHaveLength(2);
    expect(wrapper.text()).toContain("代码审查官");
    expect(wrapper.text()).toContain("技术写作助手");
  });

  it("shows an empty state and emits clear", async () => {
    const wrapper = mount(BotGrid, { props: { bots: [] } });

    expect(wrapper.text()).toContain("没有找到匹配的 Bot");
    await wrapper.get("button").trigger("click");
    expect(wrapper.emitted("clear")).toHaveLength(1);
  });
});
