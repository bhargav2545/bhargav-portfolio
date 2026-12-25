import type { Locale } from "../../../i18n/types";

export const previews = {
  de: () => import("./de"),
  en: () => import("./en"),
} satisfies Record<Locale, () => Promise<{ default: import("../../types").GalleryAssetPreview[] }>>;
