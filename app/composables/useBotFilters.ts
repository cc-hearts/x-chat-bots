import { useRoute, useRouter } from "#imports";
import { computed, nextTick, ref, watch, type MaybeRefOrGetter } from "vue";
import { toValue } from "vue";
import type { Bot } from "../types/bot";
import {
  filterBots,
  parseBotFilters,
  sameBotFilters,
  serializeBotFilters,
  type BotFilterState,
  type CategoryFilter,
} from "../utils/botFilters";

export function useBotFilters(source: MaybeRefOrGetter<Bot[]>) {
  const route = useRoute();
  const router = useRouter();
  const initial = parseBotFilters(route.query);

  const query = ref(initial.query);
  const category = ref<CategoryFilter>(initial.category);
  const selectedTags = ref<string[]>([...initial.tags]);
  const applyingUrl = ref(false);

  const filteredBots = computed(() =>
    filterBots(toValue(source), {
      query: query.value,
      category: category.value,
      tags: selectedTags.value,
    }),
  );

  const hasActiveFilters = computed(
    () => Boolean(query.value.trim()) || category.value !== "all" || selectedTags.value.length > 0,
  );

  function currentState(): BotFilterState {
    return {
      query: query.value,
      category: category.value,
      tags: [...selectedTags.value],
    };
  }

  function syncUrl() {
    if (applyingUrl.value) return;

    const filters = serializeBotFilters(currentState());
    const nextQuery: Record<string, string | string[]> = {};

    for (const [key, value] of Object.entries(route.query)) {
      if (!["q", "category", "tags"].includes(key) && value !== undefined) {
        nextQuery[key] = value as string | string[];
      }
    }

    Object.assign(nextQuery, filters);
    void router.replace({ query: nextQuery });
  }

  watch([query, category, selectedTags], syncUrl, { deep: true });

  watch(
    () => route.query,
    (nextQuery) => {
      const parsed = parseBotFilters(nextQuery);
      if (sameBotFilters(parsed, currentState())) return;

      applyingUrl.value = true;
      query.value = parsed.query;
      category.value = parsed.category;
      selectedTags.value = [...parsed.tags];
      void nextTick(() => {
        applyingUrl.value = false;
      });
    },
    { deep: true },
  );

  function setCategory(value: CategoryFilter) {
    category.value = value;
  }

  function toggleTag(tag: string) {
    selectedTags.value = selectedTags.value.includes(tag)
      ? selectedTags.value.filter((item) => item !== tag)
      : [...selectedTags.value, tag];
  }

  function clearFilters() {
    query.value = "";
    category.value = "all";
    selectedTags.value = [];
  }

  return {
    query,
    category,
    selectedTags,
    filteredBots,
    hasActiveFilters,
    setCategory,
    toggleTag,
    clearFilters,
  };
}
