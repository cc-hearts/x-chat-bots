import {
  CAST,
  DEFAULT_FACE,
  autoNoseForKey,
  fnv1a32,
  renderStaticSvg,
  type CharacterState,
} from "@aora-bot/engine";

const cache = new Map<string, string>();
const MAX_CACHE = 512;

function pickPreset(seed: string) {
  const clean = seed.trim() || "x-chat-bot";
  return (CAST[fnv1a32(clean) % CAST.length] ?? CAST[0])!;
}

export function renderBotAvatarDataUri(
  seed: string,
  options: { dark?: boolean; sizePx?: number; state?: CharacterState } = {},
): string {
  const clean = seed.trim() || "x-chat-bot";
  const preset = pickPreset(clean);
  const face = preset.face ?? DEFAULT_FACE;
  const state = options.state ?? "idle";
  const scheme = options.dark ? "dark" : "light";
  const sizePx = options.sizePx ?? 128;
  const key = `${clean}|${state}|${scheme}|${sizePx}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const svg = renderStaticSvg({
    shape: preset.shape,
    color: preset.color,
    face,
    variant: "solid",
    nose: face === "line" ? (preset.nose ?? autoNoseForKey(`${preset.shape}:${preset.color}`)) : undefined,
    state,
    sizePx,
    colorScheme: "page",
  });
  const themed = svg.replace("<svg ", `<svg style="color-scheme:${scheme}" `);
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(themed)}`;

  if (cache.size >= MAX_CACHE) {
    const first = cache.keys().next().value;
    if (first !== undefined) cache.delete(first);
  }
  cache.set(key, uri);
  return uri;
}
