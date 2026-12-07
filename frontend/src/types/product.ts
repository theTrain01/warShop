export type Category = "clothing" | "shoes";

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface ProductSpec {
  labelRu: string;
  labelEn: string;
  valueRu: string;
  valueEn: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  color: string;
  images: string[];
  sizes: ProductSize[];
  descriptionRu: string;
  descriptionEn: string;
  specs: ProductSpec[];
}