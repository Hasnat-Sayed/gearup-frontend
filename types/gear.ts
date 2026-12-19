import type { Review } from "@/types/review";

export type Category = {
  id: string;
  name: string;
};

export type GearItem = {
  id: string;
  name: string;
  description: string;
  brand: string | null;
  images: string[];
  // The backend sends money as text, e.g. "15.5".
  pricePerDay: string;
  quantityTotal: number;
  quantityAvailable: number;
  providerId: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
};

export type GearListItem = GearItem & {
  category: Category;
  provider: { id: string; name: string };
  _count: { reviews: number };
};

export type GearDetails = GearItem & {
  category: Category;
  provider: { id: string; name: string };
  reviews: Review[];
};

export type InventoryItem = GearItem & {
  category: Category;
};

export type AdminGearItem = GearItem & {
  category: Category;
  provider: { id: string; name: string; email: string };
  _count: { reviews: number };
};

export type GearQuery = {
  searchTerm?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sortBy?: "createdAt" | "pricePerDay" | "name";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
};

export type GearFilterOptions = {
  categories: string[];
  brands: string[];
  highestPrice: number;
};

export type GearInput = {
  name: string;
  description: string;
  brand?: string;
  images: string[];
  pricePerDay: number;
  quantityTotal: number;
  categoryId: string;
};
