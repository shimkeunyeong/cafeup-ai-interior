export type InteriorConcept = "Nordic" | "Industrial" | "Vintage" | "Japandi";

export interface ShoppingItem {
  category: string;
  material: string;
  color: string;
  style: string;
  price: number;
  searchQuery: string;
}

export type Screen = 'welcome' | 'config' | 'loading' | 'results';