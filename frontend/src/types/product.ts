import type { LocalizedString } from "../i18n/translations";

export type Category = "clothing" | "shoes";

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface ProductSpec {
  label: LocalizedString;
  value: LocalizedString;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  color: string;
  sizes: ProductSize[];
  images: string[];
  description: LocalizedString;
  specs: ProductSpec[];
}