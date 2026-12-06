<script setup lang="ts">
import { ArrowLeft, FileText, Info } from "lucide-vue-next";
import { computed } from "vue";
import { useBotCatalog } from "../../composables/useBotCatalog";
import { useLocale } from "../../composables/useLocale";
import { categoryTheme } from "../../utils/categoryTheme";
import CopyButton from "../../components/CopyButton.vue";
import ThemeToggle from "../../components/ThemeToggle.vue";
import LanguageToggle from "../../components/LanguageToggle.vue";
import BotAvatar from "../../components/BotAvatar.vue";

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
    <header class="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div class="app-container flex h-[72px] items-center gap-3">
        <NuxtLink to="/" class="inline-flex min-h-10 items-center gap-2 rounded-full px-2 text-sm text-muted transition-colors hover:bg-surface-muted hover:text-foreground">
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          {{ t("back") }}
        </NuxtLink>
        <span class="ml-auto hidden text-xs font-semibold tracking-tight sm:block">X-Chat Bots</span>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>

    <main class="app-container py-8 lg:py-12">
      <div class="grid items-start gap-6 lg:grid-cols-[350px_minmax(0,1fr)]">
        <aside class="space-y-4 lg:sticky lg:top-24">
          <section class="surface-card p-6 shadow-card sm:p-7">
            <div class="flex items-start justify-between gap-4">
              <span class="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-surface-muted ring-1 ring-inset ring-black/5">
                <BotAvatar :seed="bot.id" :name="displayName" :size="56" />
              </span>
              <span class="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]" :class="categoryTheme[bot.category].badge">
                {{ displayCategory }}
              </span>
            </div>

            <h1 class="display-title mt-6 text-4xl font-semibold leading-tight sm:text-5xl">{{ displayName }}</h1>
            <p class="mt-4 text-sm leading-7 text-muted">{{ displaySummary }}</p>

            <div class="mt-6 [&>button]:w-full">
              <CopyButton :text="displaySoul" :label="t('copySoulDefinition')" />
            </div>

            <div class="mt-6 flex flex-wrap gap-1.5">
              <span v-for="tag in bot.tags" :key="tag" class="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-[10px] text-muted">
                {{ tag }}
              </span>
            </div>

            <dl class="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5 text-xs">
              <div>
                <dt class="text-muted">{{ t("botId") }}</dt>
                <dd class="mt-1 break-all font-mono text-foreground">{{ bot.id }}</dd>
              </div>
              <div>
                <dt class="text-muted">{{ t("languageLabel") }}</dt>
                <dd class="mt-1 font-mono text-foreground">zh-CN / en</dd>
              </div>
              <div>
                <dt class="text-muted">{{ t("version") }}</dt>
                <dd class="mt-1 font-mono text-foreground">{{ bot.version }}</dd>
              </div>
              <div>
                <dt class="text-muted">{{ t("tags") }}</dt>
                <dd class="mt-1 font-mono text-foreground">{{ bot.tags.length }}</dd>
              </div>
            </dl>
          </section>

          <div class="flex gap-3 rounded-3xl border border-border bg-surface-muted/60 p-5 text-xs leading-6 text-muted">
            <Info class="mt-0.5 h-4 w-4 flex-none text-accent" aria-hidden="true" />
            <p>{{ t("copyHint") }}</p>
          </div>
        </aside>

        <section class="surface-card overflow-hidden shadow-card" aria-labelledby="soul-title">
          <header class="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-7">
            <div class="flex items-center gap-2">
              <FileText class="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 id="soul-title" class="text-sm font-semibold">{{ t("soulDefinition") }}</h2>
            </div>
            <span class="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-[10px] text-muted">Markdown</span>
          </header>
          <pre class="max-h-[calc(100vh-220px)] min-h-96 overflow-auto whitespace-pre-wrap break-words bg-surface p-5 font-mono text-xs leading-7 text-foreground sm:p-8 sm:text-[13px]">{{ displaySoul }}</pre>
        </section>
      </div>
    </main>
  </div>
</template>
