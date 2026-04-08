import api from ".";
import type { TierAttributes } from "my-types";

interface ApiResponse<T> {
  payload: T;
}

export const getAllCategories = async (): Promise<TierAttributes[]> => {
  const res = await api.get<ApiResponse<TierAttributes[]>>("/tier");
  return res.data.payload;
};