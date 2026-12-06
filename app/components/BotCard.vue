<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
import { computed } from "vue";
import type { Bot } from "../types/bot";
import { categoryTheme } from "../utils/categoryTheme";
import { useLocale } from "../composables/useLocale";
import BotAvatar from "./BotAvatar.vue";

const props = defineProps<{
  bot: Bot;
}>();

const { locale, t } = useLocale();
const displayName = computed(() => locale.value === "en" ? props.bot.nameEn : props.bot.name);
const displaySummary = computed(() => locale.value === "en" ? props.bot.summaryEn : props.bot.summary);
const displayCategory = computed(() => locale.value === "en" ? props.bot.categoryNameEn : props.bot.categoryName);
</script>

<template>
  <NuxtLink
    :to="`/bots/${bot.id}`"
    class="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-border/80 bg-surface/90 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-float sm:p-6"
  >
    <span class="flex items-start justify-between gap-4">
      <span class="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-surface-muted ring-1 ring-inset ring-black/5">
        <BotAvatar :seed="bot.id" :name="displayName" :size="48" />
      </span>
      <span class="grid h-9 w-9 place-items-center rounded-full border border-border text-muted transition-all group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
        <ArrowUpRight class="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </span>

    <span class="mt-6 flex items-center gap-2">
      <span class="text-[10px] font-semibold uppercase tracking-[0.16em]" :class="categoryTheme[bot.category].badge">
        {{ displayCategory }}
      </span>
    </span>

    <h2 class="display-title mt-2 text-[25px] font-semibold leading-tight">
      {{ displayName }}
    </h2>
    <p class="mt-3 line-clamp-3 text-sm leading-6 text-muted">{{ displaySummary }}</p>

    <span class="mt-5 flex flex-wrap gap-1.5">
      <span
        v-for="tag in bot.tags.slice(0, 3)"
        :key="tag"
        class="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-[10px] text-muted"
      >
        {{ tag }}
      </span>
      <span v-if="bot.tags.length > 3" class="rounded-full px-2 py-1 text-[10px] text-muted">
        +{{ bot.tags.length - 3 }}
      </span>
    </span>

    <span class="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted">
      <span class="font-medium text-foreground">{{ t("viewSoul") }}</span>
      <span class="font-mono">v{{ bot.version }}</span>
    </span>
  </NuxtLink>
</template>
