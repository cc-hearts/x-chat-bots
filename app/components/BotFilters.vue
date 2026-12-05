<script setup lang="ts">
import { ChevronDown, RotateCcw, Tags } from "lucide-vue-next";
import { useLocale } from "../composables/useLocale";

defineProps<{
  tags: string[];
  selectedTags: string[];
  resultCount: number;
  hasActiveFilters: boolean;
}>();

const emit = defineEmits<{
  "toggle-tag": [string];
  clear: [];
}>();

const { locale, t } = useLocale();
</script>

<template>
  <details class="group relative flex-none">
    <summary
      class="flex min-h-10 list-none items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm text-foreground transition-colors hover:border-foreground/30 [&::-webkit-details-marker]:hidden"
    >
      <Tags class="h-4 w-4 text-muted" aria-hidden="true" />
      {{ t("tags") }}
      <span v-if="selectedTags.length" class="rounded-full bg-foreground px-1.5 py-0.5 text-[10px] text-background">
        {{ selectedTags.length }}
      </span>
      <ChevronDown class="h-4 w-4 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>

    <div class="absolute right-0 z-40 mt-2 w-[min(88vw,680px)] rounded-3xl border border-border bg-surface p-4 shadow-float sm:p-5">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 class="text-sm font-semibold">{{ t("tags") }}</h2>
          <p class="mt-1 text-xs text-muted">{{ t("currentResults", { n: resultCount }) }}</p>
        </div>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs text-muted hover:bg-surface-muted hover:text-foreground"
          @click="emit('clear')"
        >
          <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
          {{ t("clear") }}
        </button>
      </div>

      <div class="flex max-h-72 flex-wrap gap-2 overflow-auto">
        <button
          v-for="tag in tags"
          :key="tag"
          type="button"
          :aria-pressed="selectedTags.includes(tag)"
          class="rounded-full border px-3 py-1.5 text-xs transition-colors"
          :class="selectedTags.includes(tag) ? 'border-accent bg-accent/10 text-foreground' : 'border-border text-muted hover:border-accent/40 hover:text-foreground'"
          @click="emit('toggle-tag', tag)"
        >
          {{ tag }}
        </button>
      </div>
    </div>
  </details>
</template>
