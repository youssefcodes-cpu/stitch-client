import type { GarmentSize, Product } from "../types/store";

export const PRODUCTS: Product[] = [
  {
    id: "sahara-set-black",
    name: "Sahara Set — Black",
    colorway: "Obsidian Black",
    price: 118,
    image: "/assets/aistudio/Black_SanityWorldwide_Streetwear_Set_e50088ad.png",
    imageFit: "contain",
    gallery: [
      {
        src: "/assets/aistudio/Black_SanityWorldwide_Streetwear_Set_e50088ad.png",
        label: "Product",
        fit: "contain",
      },
      {
        src: "/src/assets/images/hero_sahara_black_model_1797093630374.jpg",
        label: "On Body",
        fit: "contain",
      },
    ],
    description:
      "Two-piece 100% heavyweight cotton tracksuit set in black. Boxy drop-shoulder crewneck paired with wide-leg drawstring sweatpants, finished with vertical white calligraphic puff lettering.",
    specs: [
      { label: "Fabric", value: "100% cotton" },
      { label: "Weight", value: "High GSM heavyweight" },
      { label: "Fit", value: "Oversized crewneck & wide-leg pant" },
      { label: "Print", value: "Sérigraphie puff print" },
    ],
    care: "Wash cold inside out. Hang dry. Do not iron directly on the print.",
  },
  {
    id: "sahara-set-pink",
    name: "Sahara Set — Pastel Pink",
    colorway: "Pastel Pink",
    price: 118,
    image: "/assets/aistudio/Pastel_Pink_Sunguga_Tracksuit_Set_41dfbdc9.png",
    imageFit: "contain",
    gallery: [
      {
        src: "/assets/aistudio/Pastel_Pink_Sunguga_Tracksuit_Set_41dfbdc9.png",
        label: "Product",
        fit: "contain",
      },
      {
        src: "/src/assets/images/hero_sahara_pink_model_1797093631259.jpg",
        label: "On Body",
        fit: "contain",
      },
    ],
    description:
      "Two-piece 100% heavyweight cotton tracksuit set in pastel pink. Boxy drop-shoulder crewneck paired with wide-leg drawstring sweatpants, finished with raised white calligraphic puff lettering.",
    specs: [
      { label: "Fabric", value: "100% cotton" },
      { label: "Weight", value: "High GSM heavyweight" },
      { label: "Fit", value: "Oversized crewneck & wide-leg pant" },
      { label: "Print", value: "Sérigraphie puff print" },
    ],
    care: "Wash cold inside out. Hang dry. Do not iron directly on the print.",
  },
];

export const SIZE_GUIDE: {
  size: GarmentSize;
  chest: string;
  length: string;
}[] = [
  { size: "S", chest: "60 cm", length: "64 cm" },
  { size: "M", chest: "63 cm", length: "66 cm" },
  { size: "L", chest: "66 cm", length: "68 cm" },
];
