<script setup lang="ts">
import { watchEffect } from "vue";
import { useLocale } from "./composables/useLocale";

const { locale } = useLocale();

watchEffect(() => {
  if (process.client) {
    document.documentElement.lang = locale.value;
  }
});
</script>

<template>
  <div class="min-h-screen bg-background text-foreground transition-colors duration-200">
    <NuxtPage />
  </div>
</template>
