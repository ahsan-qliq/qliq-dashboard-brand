import type { InfluencerValidationSearchT } from "@/lib/types";
import axiosInstance from "../axiosInstance";

export const getAllInfluencer = async ({
  query,
  page,
  limit,
}: InfluencerValidationSearchT) => {
  const response = await axiosInstance.get("/influencers", {
    params: { query, page, limit },
    baseURL: "http://localhost:9002/api",
  });
  return response.data;
};
