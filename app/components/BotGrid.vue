<script setup lang="ts">
import { SearchX } from "lucide-vue-next";
import type { Bot } from "../types/bot";
import BotCard from "./BotCard.vue";
import { useLocale } from "../composables/useLocale";

defineProps<{
  bots: Bot[];
}>();

const emit = defineEmits<{
  clear: [];
}>();

const { t } = useLocale();
</script>

<template>
  <div v-if="bots.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <BotCard v-for="bot in bots" :key="bot.id" :bot="bot" />
  </div>

  <div
    v-else
    class="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 px-6 text-center"
  >
    <span class="grid h-12 w-12 place-items-center rounded-2xl bg-surface-muted text-muted">
      <SearchX class="h-5 w-5" aria-hidden="true" />
    </span>
    <h2 class="mt-4 text-base font-semibold">{{ t("emptyTitle") }}</h2>
    <p class="mt-1 max-w-sm text-sm text-muted">{{ t("emptyDescription") }}</p>
    <button
      type="button"
      class="mt-5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
      @click="emit('clear')"
    >
      {{ t("clearFilters") }}
    </button>
  </div>
</template>
