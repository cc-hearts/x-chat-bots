import { ref } from "vue";
import {
  LOCALES,
  messages,
  type Locale,
  type MessageKey,
} from "../i18n/messages";

const locale = ref<Locale>("zh-CN");
let initialized = false;

function isLocale(value: string | null): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function useLocale() {
  if (typeof window !== "undefined" && !initialized) {
    const stored = localStorage.getItem("x-chat-bots-locale");
    if (isLocale(stored)) locale.value = stored;
    initialized = true;
  }

  function t(key: MessageKey, params?: Record<string, string | number>): string {
    const value = messages[locale.value][key];
    return typeof value === "function" ? value(params) : value;
  }

  function setLocale(value: Locale) {
    locale.value = value;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("x-chat-bots-locale", value);
    }
  }

  return {
    locale,
    t,
    setLocale,
  };
}
