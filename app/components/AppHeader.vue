<script setup lang="ts">
import { Github, Search, X } from "lucide-vue-next";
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
  <header class="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
    <div class="app-container flex h-[72px] items-center gap-2 sm:gap-3">
      <NuxtLink to="/" class="flex flex-none items-center gap-2.5" :aria-label="locale === 'en' ? 'X-Chat Bots home' : 'X-Chat Bots 首页'">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-foreground text-sm font-black text-background">X</span>
        <span class="hidden text-sm font-bold tracking-tight sm:block">X-Chat Bots</span>
      </NuxtLink>

      <label class="relative ml-auto flex min-w-0 max-w-xl flex-1 items-center">
        <Search class="pointer-events-none absolute left-4 h-4 w-4 text-muted" aria-hidden="true" />
        <input
          :value="query"
          type="search"
          :aria-label="t('searchLabel')"
          :placeholder="t('searchPlaceholder')"
          class="h-11 w-full rounded-full border border-border bg-surface/80 pl-11 pr-10 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          @input="emit('update:query', ($event.target as HTMLInputElement).value)"
        />
        <button
          v-if="query"
          type="button"
          :aria-label="t('clearSearch')"
          class="absolute right-2 grid h-7 w-7 place-items-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground"
          @click="emit('update:query', '')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </label>

      <span class="hidden whitespace-nowrap text-xs text-muted xl:block">{{ t("resultCount", { n: resultCount }) }}</span>
      <a
        href="https://github.com/cc-hearts/x-chat-bots"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub repository"
        title="GitHub"
        class="grid h-9 w-9 flex-none place-items-center rounded-full border border-border text-muted transition-colors hover:border-foreground/30 hover:text-foreground"
      >
        <Github class="h-4 w-4" aria-hidden="true" />
      </a>
      <LanguageToggle />
      <ThemeToggle />
    </div>
  </header>
</template>
