<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
import type { Bot } from "../types/bot";
import { categoryTheme } from "../utils/categoryTheme";
import { useLocale } from "../composables/useLocale";
import { computed } from "vue";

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
    class="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg focus-visible:-translate-y-0.5"
  >
    <span
      class="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      :class="categoryTheme[bot.category].glow"
      aria-hidden="true"
    />

    <span class="relative flex items-start justify-between gap-3">
      <span class="grid h-11 w-11 place-items-center rounded-2xl text-base font-bold" :class="categoryTheme[bot.category].avatar">
        {{ displayName.slice(0, 1) }}
      </span>
      <ArrowUpRight class="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
    </span>

    <span class="relative mt-4 flex items-center gap-2">
      <h2 class="text-base font-semibold tracking-tight">{{ displayName }}</h2>
      <span class="rounded-full px-2 py-0.5 text-[10px] font-medium" :class="categoryTheme[bot.category].badge">
        {{ displayCategory }}
      </span>
    </span>

    <span class="relative mt-2 line-clamp-3 text-sm leading-6 text-muted">{{ displaySummary }}</span>

    <span class="relative mt-4 flex flex-wrap gap-1.5">
      <span
        v-for="tag in bot.tags.slice(0, 3)"
        :key="tag"
        class="rounded-full border border-border px-2 py-1 font-mono text-[10px] text-muted"
      >
        {{ tag }}
      </span>
      <span v-if="bot.tags.length > 3" class="rounded-full px-2 py-1 text-[10px] text-muted">
        +{{ bot.tags.length - 3 }}
      </span>
    </span>

    <span class="relative mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-muted">
      <span>{{ t("viewSoul") }}</span>
      <span class="font-mono">v{{ bot.version }}</span>
    </span>
  </NuxtLink>
</template>
