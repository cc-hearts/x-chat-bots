<script setup lang="ts">
import { Search, X } from "lucide-vue-next";
import { useLocale } from "../composables/useLocale";
import LanguageToggle from "./LanguageToggle.vue";

defineProps<{
  query: string;
  resultCount: number;
}>();

const emit = defineEmits<{
  "update:query": [string];
}>();

const { locale, t } = useLocale();
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
    <div class="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="flex flex-none items-center gap-2.5" :aria-label="locale === 'en' ? 'X-Chat Bots home' : 'X-Chat Bots 首页'">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-sm font-black text-accent-foreground">
          X
        </span>
        <span class="hidden text-sm font-bold tracking-tight sm:block">X-Chat Bots</span>
      </NuxtLink>

      <label class="relative ml-auto flex min-w-0 max-w-xl flex-1 items-center">
        <Search class="pointer-events-none absolute left-3 h-4 w-4 text-muted" aria-hidden="true" />
        <input
          :value="query"
          type="search"
          :aria-label="t('searchLabel')"
          :placeholder="t('searchPlaceholder')"
          class="h-10 w-full rounded-xl border border-border bg-surface pl-9 pr-9 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          @input="emit('update:query', ($event.target as HTMLInputElement).value)"
        />
        <button
          v-if="query"
          type="button"
          :aria-label="t('clearSearch')"
          class="absolute right-2 grid h-7 w-7 place-items-center rounded-lg text-muted hover:bg-surface-muted hover:text-foreground"
          @click="emit('update:query', '')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </label>

      <span class="hidden whitespace-nowrap text-xs text-muted sm:block">{{ t('resultCount', { n: resultCount }) }}</span>
      <LanguageToggle />
      <ThemeToggle />
    </div>
  </header>
</template>
