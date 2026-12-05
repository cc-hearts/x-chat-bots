import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BotCard from "../components/BotCard.vue";
import { useLocale } from "../composables/useLocale";
import { reviewerBot } from "./fixtures";

describe("BotCard", () => {
  it("renders role metadata and links to the detail page", () => {
    const wrapper = mount(BotCard, {
      props: { bot: reviewerBot },
      global: {
        stubs: {
          NuxtLink: {
            props: ["to"],
            template: '<a :href="to"><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain("代码审查官");
    expect(wrapper.text()).toContain("工程开发");
    expect(wrapper.text()).toContain("code-review");
    expect(wrapper.get("a").attributes("href")).toBe("/bots/code-reviewer");
  });

  it("renders English metadata when the locale is English", () => {
    const { setLocale } = useLocale();
    setLocale("en");
    const wrapper = mount(BotCard, {
      props: { bot: reviewerBot },
      global: {
        stubs: {
          NuxtLink: {
            props: ["to"],
            template: '<a :href="to"><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain("Code Reviewer");
    expect(wrapper.text()).toContain("Engineering");
    expect(wrapper.text()).toContain("Reviews correctness");
    setLocale("zh-CN");
  });
});
