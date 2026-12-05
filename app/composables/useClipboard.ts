import { onBeforeUnmount, ref } from "vue";

type CopyStatus = "idle" | "copied" | "error";

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    textarea.remove();
  }

  return copied;
}

export function useClipboard() {
  const status = ref<CopyStatus>("idle");
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy(text: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (!fallbackCopy(text)) {
        throw new Error("copy failed");
      }
      status.value = "copied";
    } catch {
      status.value = "error";
    }

    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      status.value = "idle";
    }, 1800);
  }

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer);
  });

  return {
    status,
    copy,
  };
}
