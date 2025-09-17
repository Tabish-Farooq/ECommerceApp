// src/repositories/productRepository.ts
import { fetchProductsFromApi, Product } from "../services/apiService";

export const ProductRepository = {
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetchProductsFromApi();
      return response;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  },

  // <- NEW: return a single product by id
  getProductById: async (id: number): Promise<Product | undefined> => {
    try {
      const all = await fetchProductsFromApi();
      return all.find((p) => p.id === id);
    } catch (error) {
      console.error("Error fetching product by id:", error);
      return undefined;
    }
  },
};
