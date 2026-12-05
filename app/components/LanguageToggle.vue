<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import type { Locale } from "../i18n/messages";

const { locale, setLocale, t } = useLocale();

const options: Array<{ value: Locale; label: string; name: string }> = [
  { value: "zh-CN", label: "中", name: "中文" },
  { value: "en", label: "EN", name: "English" },
];
</script>

<template>
  <div
    role="group"
    :aria-label="t('language')"
    class="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-label="option.name"
      :aria-pressed="locale === option.value"
      :title="option.name"
      class="grid h-8 min-w-8 place-items-center rounded-full px-2 text-[11px] font-semibold text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
      :class="locale === option.value ? 'bg-surface-muted text-foreground' : ''"
      @click="setLocale(option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>
