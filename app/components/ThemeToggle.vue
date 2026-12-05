<script setup lang="ts">
import { Monitor, Moon, Sun } from "lucide-vue-next";

const colorMode = useColorMode();

const options = [
  { value: "light", label: "浅色", icon: Sun },
  { value: "dark", label: "深色", icon: Moon },
  { value: "system", label: "跟随系统", icon: Monitor },
] as const;
</script>

<template>
  <div
    role="group"
    aria-label="主题"
    class="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-label="option.label"
      :aria-pressed="colorMode.preference === option.value"
      :title="option.label"
      class="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
      :class="colorMode.preference === option.value ? 'bg-surface-muted text-foreground' : ''"
      @click="colorMode.preference = option.value"
    >
      <component :is="option.icon" class="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
</template>
