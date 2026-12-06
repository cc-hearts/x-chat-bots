<script setup lang="ts">
import { ArrowUpRight, Blocks, Copy, Search, Sparkles } from "lucide-vue-next";
import { computed } from "vue";
import AppHeader from "../components/AppHeader.vue";
import BotFilters from "../components/BotFilters.vue";
import BotGrid from "../components/BotGrid.vue";
import CategoryNav from "../components/CategoryNav.vue";
import BotAvatar from "../components/BotAvatar.vue";
import { useBotCatalog } from "../composables/useBotCatalog";
import { useBotFilters } from "../composables/useBotFilters";
import { useLocale } from "../composables/useLocale";
import { categoryTheme } from "../utils/categoryTheme";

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

const featuredBot = computed(() => bots.value[0]!);
const featuredName = computed(() =>
  locale.value === "en" ? featuredBot.value.nameEn : featuredBot.value.name,
);
const featuredSummary = computed(() =>
  locale.value === "en" ? featuredBot.value.summaryEn : featuredBot.value.summary,
);
const featuredCategory = computed(() =>
  locale.value === "en" ? featuredBot.value.categoryNameEn : featuredBot.value.categoryName,
);
const featuredSoul = computed(() =>
  locale.value === "en" ? featuredBot.value.soulEn : featuredBot.value.soul,
);
const featuredPreview = computed(() => featuredSoul.value.split("\n").slice(0, 9).join("\n"));

useSeoMeta({
  title: "X-Chat Bots",
  description: () => t("heroDescription"),
});
</script>

<template>
  <div class="min-h-screen">
    <AppHeader :query="query" :result-count="filteredBots.length" @update:query="query = $event" />

    <main class="app-container py-6 lg:py-10">
      <section class="relative overflow-hidden rounded-[36px] border border-border bg-surface/80 px-6 py-10 shadow-card sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div class="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div class="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />
        <div class="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden="true" />

        <div class="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p class="eyebrow flex items-center gap-2 text-accent">
              <Sparkles class="h-4 w-4" aria-hidden="true" />
              {{ t("heroEyebrow") }}
            </p>
            <h1 class="display-title mt-5 text-balance text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
              {{ t("heroTitleLead") }}<span class="text-accent">{{ t("heroTitleAccent") }}</span>
            </h1>
            <p class="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
              {{ t("heroDescription") }}
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
              <span class="pill text-muted">
                <Search class="h-3.5 w-3.5" aria-hidden="true" />
                {{ t("statBots", { n: bots.length }) }}
              </span>
              <span class="pill text-muted">
                <Blocks class="h-3.5 w-3.5" aria-hidden="true" />
                {{ t("statCategories", { n: categories.length }) }}
              </span>
              <span class="pill text-muted">
                <Copy class="h-3.5 w-3.5" aria-hidden="true" />
                {{ t("statCopy") }}
              </span>
            </div>
          </div>

          <NuxtLink
            :to="`/bots/${featuredBot.id}`"
            class="group relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          >
            <div class="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-accent/15 via-transparent to-sky-400/15 blur-2xl" aria-hidden="true" />
            <div class="relative rotate-1 rounded-[30px] border border-border bg-background/95 p-5 shadow-float transition-transform duration-300 group-hover:rotate-0 sm:p-6">
              <div class="flex items-center justify-between gap-3">
                <span class="eyebrow text-muted">{{ locale === "en" ? "Featured role" : "精选角色" }}</span>
                <ArrowUpRight class="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>

              <div class="mt-6 flex items-center gap-3">
                <span class="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-surface-muted ring-1 ring-inset ring-black/5">
                  <BotAvatar :seed="featuredBot.id" :name="featuredName" :size="48" />
                </span>
                <div class="min-w-0">
                  <h2 class="display-title truncate text-2xl font-semibold">{{ featuredName }}</h2>
                  <p class="mt-1 text-xs text-muted">{{ featuredCategory }}</p>
                </div>
              </div>

              <p class="mt-4 line-clamp-2 text-sm leading-6 text-muted">{{ featuredSummary }}</p>

              <pre class="mt-5 h-36 overflow-hidden rounded-2xl border border-border bg-surface p-4 font-mono text-[10px] leading-5 text-muted">{{ featuredPreview }}</pre>

              <div class="mt-4 flex flex-wrap gap-1.5">
                <span v-for="tag in featuredBot.tags.slice(0, 3)" :key="tag" class="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-[10px] text-muted">
                  {{ tag }}
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <div class="mt-8 flex flex-col gap-3 rounded-[26px] border border-border bg-surface/60 p-3 sm:p-4 lg:flex-row lg:items-center">
        <CategoryNav :categories="categories" :active="category" @update:active="setCategory" />
        <BotFilters
          :tags="tags"
          :selected-tags="selectedTags"
          :result-count="filteredBots.length"
          :has-active-filters="hasActiveFilters"
          @toggle-tag="toggleTag"
          @clear="clearFilters"
        />
      </div>

      <section :aria-label="t('botList')" class="mt-10">
        <div class="mb-5 flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow text-muted">{{ t("heroEyebrow") }}</p>
            <h2 class="display-title mt-2 text-3xl font-semibold sm:text-4xl">{{ activeCategoryName }}</h2>
            <p class="mt-2 text-sm text-muted">{{ t("chooseBot") }}</p>
          </div>
          <span class="whitespace-nowrap rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted">
            {{ filteredBots.length }} / {{ bots.length }}
          </span>
        </div>

        <BotGrid :bots="filteredBots" @clear="clearFilters" />
      </section>
    </main>

    <footer class="app-container pb-10 pt-4 text-xs text-muted">
      <div class="flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p>{{ t("footer") }}</p>
        <p class="font-mono">X-Chat Bots · {{ new Date().getFullYear() }}</p>
      </div>
    </footer>
  </div>
</template>
