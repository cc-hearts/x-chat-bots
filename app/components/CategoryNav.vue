<script setup lang="ts">
import { Layers3 } from "lucide-vue-next";
import type { BotCategory } from "../types/bot";
import type { CategoryFilter } from "../utils/botFilters";

defineProps<{
  categories: BotCategory[];
  active: CategoryFilter;
}>();

const emit = defineEmits<{
  "update:active": [CategoryFilter];
}>();

const allCount = (categories: BotCategory[]) =>
  categories.reduce((total, category) => total + category.bots.length, 0);
</script>

<template>
  <nav aria-label="Bot 分类" class="flex w-full min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
    <button
      type="button"
      :aria-pressed="active === 'all'"
      class="flex flex-none items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors"
      :class="active === 'all' ? 'border-accent bg-accent/10 text-foreground' : 'border-transparent text-muted hover:bg-surface-muted hover:text-foreground'"
      @click="emit('update:active', 'all')"
    >
      <span class="flex items-center gap-2">
        <Layers3 class="h-4 w-4" aria-hidden="true" />
        全部 Bot
      </span>
      <span class="text-xs tabular-nums">{{ allCount(categories) }}</span>
    </button>

    <button
      v-for="category in categories"
      :key="category.id"
      type="button"
      :aria-pressed="active === category.id"
      class="flex flex-none items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors"
      :class="active === category.id ? 'border-accent bg-accent/10 text-foreground' : 'border-transparent text-muted hover:bg-surface-muted hover:text-foreground'"
      @click="emit('update:active', category.id)"
    >
      <span>{{ category.name }}</span>
      <span class="text-xs tabular-nums">{{ category.bots.length }}</span>
    </button>
  </nav>
</template>
