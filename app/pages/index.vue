<script setup lang="ts">
import { Blocks, Copy, Search } from "lucide-vue-next";
import { computed } from "vue";
import AppHeader from "../components/AppHeader.vue";
import BotFilters from "../components/BotFilters.vue";
import BotGrid from "../components/BotGrid.vue";
import CategoryNav from "../components/CategoryNav.vue";
import { useBotCatalog } from "../composables/useBotCatalog";
import { useBotFilters } from "../composables/useBotFilters";
import { useLocale } from "../composables/useLocale";

const { categories, bots, tags, categoryName } = useBotCatalog();
const { locale, t } = useLocale();
const {
  query,
  category,
  selectedTags,
  filteredBots,
  hasActiveFilters,
  setCategory,
  toggleTag,
  clearFilters,
} = useBotFilters(bots);

const activeCategoryName = computed(() => {
  if (category.value === "all") return t("allBots");
  const active = categories.value.find((item) => item.id === category.value);
  return locale.value === "en" ? active?.nameEn ?? categoryName(category.value) : categoryName(category.value);
});

useSeoMeta({
  title: "X-Chat Bots",
  description: () => t("heroDescription"),
});
</script>

<template>
  <div class="min-h-screen">
    <AppHeader :query="query" :result-count="filteredBots.length" @update:query="query = $event" />

    <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <section class="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <div class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div class="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />

        <div class="relative max-w-3xl">
          <p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <Blocks class="h-4 w-4" aria-hidden="true" />
            {{ t("heroEyebrow") }}
          </p>
          <h1 class="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {{ t("heroTitleLead") }}<span class="text-accent">{{ t("heroTitleAccent") }}</span>
          </h1>
          <p class="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            {{ t("heroDescription") }}
          </p>

          <div class="mt-6 flex flex-wrap gap-2.5 text-xs">
            <span class="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-2 text-muted">
              <Search class="h-3.5 w-3.5" aria-hidden="true" />
              {{ t("statBots", { n: bots.length }) }}
            </span>
            <span class="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-2 text-muted">
              <Blocks class="h-3.5 w-3.5" aria-hidden="true" />
              {{ t("statCategories", { n: categories.length }) }}
            </span>
            <span class="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-2 text-muted">
              <Copy class="h-3.5 w-3.5" aria-hidden="true" />
              {{ t("statCopy") }}
            </span>
          </div>
        </div>
      </section>

      <div class="mt-8 grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside class="min-w-0 space-y-4 lg:sticky lg:top-24">
          <CategoryNav :categories="categories" :active="category" @update:active="setCategory" />
          <BotFilters
            :tags="tags"
            :selected-tags="selectedTags"
            :result-count="filteredBots.length"
            :has-active-filters="hasActiveFilters"
            @toggle-tag="toggleTag"
            @clear="clearFilters"
          />
        </aside>

        <section :aria-label="t('botList')" class="min-w-0">
          <div class="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold tracking-tight">{{ activeCategoryName }}</h2>
              <p class="mt-1 text-xs text-muted">{{ t("chooseBot") }}</p>
            </div>
            <span class="whitespace-nowrap text-xs text-muted">{{ filteredBots.length }} / {{ bots.length }}</span>
          </div>

          <BotGrid :bots="filteredBots" @clear="clearFilters" />
        </section>
      </div>
    </main>

    <footer class="mx-auto max-w-7xl px-4 pb-8 text-xs text-muted sm:px-6 lg:px-8">
      {{ t("footer") }}
    </footer>
  </div>
</template>
