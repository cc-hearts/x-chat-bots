<script setup lang="ts">
import { RotateCcw, Tags } from "lucide-vue-next";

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
</script>

<template>
  <section aria-label="标签筛选" class="rounded-2xl border border-border bg-surface/70 p-4">
    <div class="mb-3 flex items-center justify-between gap-3">
      <h2 class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        <Tags class="h-4 w-4" aria-hidden="true" />
        标签
      </h2>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground"
        @click="emit('clear')"
      >
        <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
        清除
      </button>
    </div>

    <div class="flex flex-wrap gap-2">
      <button
        v-for="tag in tags"
        :key="tag"
        type="button"
        :aria-pressed="selectedTags.includes(tag)"
        class="rounded-full border px-2.5 py-1.5 text-xs transition-colors"
        :class="selectedTags.includes(tag) ? 'border-accent bg-accent/10 text-foreground' : 'border-border text-muted hover:border-accent/50 hover:text-foreground'"
        @click="emit('toggle-tag', tag)"
      >
        {{ tag }}
      </button>
    </div>

    <p class="mt-4 text-xs text-muted lg:hidden">当前 {{ resultCount }} 个结果</p>
  </section>
</template>
