<script setup lang="ts">
import { computed } from "vue";
import { renderBotAvatarDataUri } from "../utils/botAvatar";

const props = withDefaults(
  defineProps<{
    seed: string;
    name: string;
    size?: number;
  }>(),
  {
    size: 48,
  },
);

const colorMode = useColorMode();
const src = computed(() =>
  renderBotAvatarDataUri(props.seed, {
    dark: colorMode.value === "dark",
    sizePx: props.size <= 32 ? 96 : 160,
  }),
);
</script>

<template>
  <img
    :src="src"
    :alt="name"
    :width="size"
    :height="size"
    class="h-full w-full object-contain"
    draggable="false"
  />
</template>
