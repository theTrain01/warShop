import type { Product, ProductSpec } from "../types/product";
import type { Lang } from "../i18n/translations";

export function getDescription(p: Product, lang: Lang) {
  return lang === "ru" ? p.descriptionRu : p.descriptionEn;
}

export function getSpecLabel(s: ProductSpec, lang: Lang) {
  return lang === "ru" ? s.labelRu : s.labelEn;
}

export function getSpecValue(s: ProductSpec, lang: Lang) {
  return lang === "ru" ? s.valueRu : s.valueEn;
}