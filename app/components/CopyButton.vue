<script setup lang="ts">
import { Check, Copy } from "lucide-vue-next";
import { computed } from "vue";
import { useClipboard } from "../composables/useClipboard";
import { useLocale } from "../composables/useLocale";

const props = withDefaults(
  defineProps<{
    text: string;
    label?: string;
  }>(),
  {
    label: "",
  },
);

const { status, copy } = useClipboard();
const { t } = useLocale();
const buttonLabel = computed(() => props.label || t("copySoulDefinition"));
</script>

<template>
  <button
    type="button"
    class="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
    :disabled="status === 'copied'"
    @click="copy(props.text)"
  >
    <Check v-if="status === 'copied'" class="h-4 w-4" aria-hidden="true" />
    <Copy v-else class="h-4 w-4" aria-hidden="true" />
    <span aria-live="polite">{{ status === "copied" ? t("copied") : status === "error" ? t("copyFailed") : buttonLabel }}</span>
  </button>
</template>
