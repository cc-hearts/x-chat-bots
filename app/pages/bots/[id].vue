<script setup lang="ts">
import { ArrowLeft, FileText } from "lucide-vue-next";
import { computed } from "vue";
import { useBotCatalog } from "../../composables/useBotCatalog";
import { useLocale } from "../../composables/useLocale";
import { categoryTheme } from "../../utils/categoryTheme";
import CopyButton from "../../components/CopyButton.vue";
import ThemeToggle from "../../components/ThemeToggle.vue";
import LanguageToggle from "../../components/LanguageToggle.vue";

const route = useRoute();
const { locale, t } = useLocale();
const { botById } = useBotCatalog();
const id = typeof route.params.id === "string" ? route.params.id : "";
const bot = botById(id);

if (!bot) {
  throw createError({ statusCode: 404, statusMessage: t("notFound") });
}

const displayName = computed(() => locale.value === "en" ? bot.nameEn : bot.name);
const displaySummary = computed(() => locale.value === "en" ? bot.summaryEn : bot.summary);
const displayCategory = computed(() => locale.value === "en" ? bot.categoryNameEn : bot.categoryName);
const displaySoul = computed(() => locale.value === "en" ? bot.soulEn : bot.soul);

useSeoMeta({
  title: () => `${displayName.value} · X-Chat Bots`,
  description: () => displaySummary.value,
});
</script>

<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div class="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
        <NuxtLink to="/" class="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm text-muted hover:bg-surface-muted hover:text-foreground">
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          {{ t("back") }}
        </NuxtLink>
        <span class="ml-auto text-xs text-muted">X-Chat Bots</span>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <section class="rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div class="flex flex-wrap items-start gap-4">
          <span class="grid h-14 w-14 flex-none place-items-center rounded-2xl text-xl font-bold" :class="categoryTheme[bot.category].avatar">
            {{ displayName.slice(0, 1) }}
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">{{ displayName }}</h1>
              <span class="rounded-full px-2.5 py-1 text-[11px] font-medium" :class="categoryTheme[bot.category].badge">
                {{ displayCategory }}
              </span>
            </div>
            <p class="mt-3 text-sm leading-7 text-muted sm:text-base">{{ displaySummary }}</p>
          </div>
          <CopyButton :text="displaySoul" :label="t('copySoulDefinition')" />
        </div>

        <dl class="mt-6 grid gap-3 border-t border-border pt-5 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt class="text-muted">{{ t("botId") }}</dt>
            <dd class="mt-1 font-mono text-foreground">{{ bot.id }}</dd>
          </div>
          <div>
            <dt class="text-muted">{{ t("languageLabel") }}</dt>
            <dd class="mt-1 font-mono text-foreground">{{ bot.language }}</dd>
          </div>
          <div>
            <dt class="text-muted">{{ t("version") }}</dt>
            <dd class="mt-1 font-mono text-foreground">{{ bot.version }}</dd>
          </div>
          <div>
            <dt class="text-muted">{{ t("tags") }}</dt>
            <dd class="mt-1 font-mono text-foreground">{{ bot.tags.join(", ") }}</dd>
          </div>
        </dl>
      </section>

      <section class="mt-6" aria-labelledby="soul-title">
        <div class="mb-3 flex items-center gap-2">
          <FileText class="h-4 w-4 text-accent" aria-hidden="true" />
          <h2 id="soul-title" class="text-sm font-semibold">{{ t("soulDefinition") }}</h2>
        </div>
        <pre class="whitespace-pre-wrap break-words rounded-3xl border border-border bg-surface p-5 font-mono text-xs leading-6 text-foreground sm:p-6 sm:text-sm">{{ displaySoul }}</pre>
      </section>

      <p class="mt-4 text-xs text-muted">{{ t("copyHint") }}</p>
    </main>
  </div>
</template>
