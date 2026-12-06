import { ref } from "vue";
import { vi } from "vitest";

vi.stubGlobal("useColorMode", () => ref("light"));
