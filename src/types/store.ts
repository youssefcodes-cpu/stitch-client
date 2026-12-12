export type GarmentSize = "S" | "M" | "L";

export interface Product {
  id: string;
  name: string;
  colorway: string;
  price: number;
  image: string;
  imageFit: "cover" | "contain";
  gallery: {
    src: string;
    label: string;
    fit: "cover" | "contain";
  }[];
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  care: string;
}

export interface CartItem {
  id: string;
  name: string;
  colorway: string;
  price: number;
  size: GarmentSize;
  quantity: number;
  image: string;
}

export type NavSection = "main" | "products" | "about" | "contact";
