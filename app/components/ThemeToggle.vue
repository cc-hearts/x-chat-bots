<script setup lang="ts">
import { Monitor, Moon, Sun } from "lucide-vue-next";
import { useLocale } from "../composables/useLocale";
import type { MessageKey } from "../i18n/messages";

const colorMode = useColorMode();
const { t } = useLocale();

const options = [
  { value: "light", labelKey: "light", icon: Sun },
  { value: "dark", labelKey: "dark", icon: Moon },
  { value: "system", labelKey: "system", icon: Monitor },
] as const satisfies ReadonlyArray<{ value: string; labelKey: MessageKey; icon: unknown }>;
</script>

<template>
  <div
    role="group"
    :aria-label="t('theme')"
    class="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-label="t(option.labelKey)"
      :aria-pressed="colorMode.preference === option.value"
      :title="t(option.labelKey)"
      class="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
      :class="colorMode.preference === option.value ? 'bg-surface-muted text-foreground' : ''"
      @click="colorMode.preference = option.value"
    >
      <component :is="option.icon" class="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
</template>
