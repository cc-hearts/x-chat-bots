<script setup lang="ts">
import { ArrowRight, SearchX } from "lucide-vue-next";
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
    class="surface-card flex min-h-80 flex-col items-center justify-center px-6 py-14 text-center shadow-card"
  >
    <span class="grid h-14 w-14 place-items-center rounded-2xl bg-surface-muted text-muted">
      <SearchX class="h-5 w-5" aria-hidden="true" />
    </span>
    <h2 class="display-title mt-5 text-3xl font-semibold">{{ t("emptyTitle") }}</h2>
    <p class="mt-2 max-w-sm text-sm leading-6 text-muted">{{ t("emptyDescription") }}</p>
    <button
      type="button"
      class="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
      @click="emit('clear')"
    >
      {{ t("clearFilters") }}
      <ArrowRight class="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
</template>
