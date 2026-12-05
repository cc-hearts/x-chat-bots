<script setup lang="ts">
import { Layers3 } from "lucide-vue-next";
import type { BotCategory } from "../types/bot";
import type { CategoryFilter } from "../utils/botFilters";
import { useLocale } from "../composables/useLocale";

defineProps<{
  categories: BotCategory[];
  active: CategoryFilter;
}>();

const emit = defineEmits<{
  "update:active": [CategoryFilter];
}>();

const { locale, t } = useLocale();
const allCount = (categories: BotCategory[]) =>
  categories.reduce((total, category) => total + category.bots.length, 0);
</script>

<template>
  <nav
    :aria-label="locale === 'en' ? 'Bot categories' : 'Bot 分类'"
    class="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1"
  >
    <button
      type="button"
      :aria-pressed="active === 'all'"
      class="flex flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all"
      :class="active === 'all' ? 'border-foreground bg-foreground text-background' : 'border-border text-muted hover:border-foreground/30 hover:text-foreground'"
      @click="emit('update:active', 'all')"
    >
      <Layers3 class="h-4 w-4" aria-hidden="true" />
      {{ t("allBots") }}
      <span class="text-[11px] opacity-70">{{ allCount(categories) }}</span>
    </button>

    <button
      v-for="category in categories"
      :key="category.id"
      type="button"
      :aria-pressed="active === category.id"
      class="flex flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all"
      :class="active === category.id ? 'border-foreground bg-foreground text-background' : 'border-border text-muted hover:border-foreground/30 hover:text-foreground'"
      @click="emit('update:active', category.id)"
    >
      {{ locale === "en" ? category.nameEn : category.name }}
      <span class="text-[11px] opacity-70">{{ category.bots.length }}</span>
    </button>
  </nav>
</template>
