import type { successfullFeesT } from "@/lib/types";
import axiosInstance from "../axiosInstance";
import axios from "axios";

interface GigData {
  title: string;
  description: string;
  typeOfGig: string;
  customerDiscountPercentage?: number;
  influencerCommissionPercentage?: number;
  startDate: string;
  endDate: string;
  amount: number;
  status: string;
  assignedUsers: string[];
  file?: string;
}

export const createGig = async (data: GigData) => {
  const response = await axiosInstance.post("/gigs/create", data, {
    baseURL: "http://localhost:8004/api",
  });
  return response.data;
};

export const uploadFile = async (data?: File) => {
  if (!data) return;

  // First get presigned URL from backend
  const response = await axiosInstance.get(
    `/upload/presigned-url?fileName=${data.name}&fileType=${data.type}`,
    {
      baseURL: "http://localhost:8889/api",
    }
  );

  const { uploadUrl, fileUrl } = response.data;

  // Then upload file directly to S3 using PUT request
  await axios.put(uploadUrl, data, {
    headers: {
      "Content-Type": data.type,
    },
  });
  return fileUrl;
};

export const deleteFile = async (data: GigData) => {
  const response = await axiosInstance.post("/gigs/create", data, {
    baseURL: "http://localhost:8004/api",
  });
  return response.data;
};

export const getAllGigs = async () => {
  const response = await axiosInstance.get(`/gig-assignments/gigs`, {
    baseURL: "http://localhost:8004/api",
  });
  console.log(response, "response from get all gigs");
  return response.data.paymentHistory;
};

export const successfullFees = async (data: successfullFeesT) => {
  const response = await axiosInstance.post("/gig/successfull-amount", data, {
    baseURL: "http://localhost:8082/api",
  });
  return response.data;
};
