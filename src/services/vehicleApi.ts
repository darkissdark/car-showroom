import axios from "axios";
import type { CategoryProductsResponse, VehicleProduct } from "@/types/vehicle";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const vehiclesCategoryQueryKey = ["vehicles", "category", "vehicle"] as const;

export const vehicleByIdQueryKey = (id: number) => ["vehicle", id] as const;

export const vehiclesStaleTime = 5 * 60 * 1000;

export const getVehiclesByCategory = async (): Promise<CategoryProductsResponse> => {
  const { data } = await api.get<CategoryProductsResponse>("/products/category/vehicle");
  return data;
};

export const getVehicleById = async (id: number): Promise<VehicleProduct> => {
  const { data } = await api.get<VehicleProduct>(`/products/${id}`);
  return data;
};
